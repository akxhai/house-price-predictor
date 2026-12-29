import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PredictionResultPanel } from './components/PredictionResultPanel';
import { PredictorForm } from './components/PredictorForm';
import { SessionHistory } from './components/SessionHistory';
import { EMPTY_FORM_VALUES } from './constants/features';
import { checkHealth, getApiBaseUrl, predictHouseValue, PredictionApiError } from './services/api';
import {
  ApiErrorInfo,
  HealthCheckResult,
  HousingFeatureKey,
  HousingFormValues,
  PredictionRecord,
  SampleProfile,
  ValidationErrors,
} from './types/housing';
import {
  getValidCoordinates,
  toNumericPayload,
  validateField,
  validateForm,
} from './utils/validation';

const SECTION_IDS: Array<'home' | 'predictor' | 'about'> = ['home', 'predictor', 'about'];

export default function App() {
  const apiBaseUrl = useMemo(() => getApiBaseUrl(), []);

  const [activeSection, setActiveSection] = useState<'home' | 'predictor' | 'about'>('home');
  const [health, setHealth] = useState<HealthCheckResult>({
    state: 'checking',
    checkedAt: '—',
  });
  const [isCheckingHealth, setIsCheckingHealth] = useState(true);

  const [formValues, setFormValues] = useState<HousingFormValues>(EMPTY_FORM_VALUES);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [touchedFields, setTouchedFields] = useState<Partial<Record<HousingFeatureKey, boolean>>>(
    {}
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const inFlightRef = useRef(false);
  const [apiError, setApiError] = useState<ApiErrorInfo | null>(null);
  const [latestPrediction, setLatestPrediction] = useState<PredictionRecord | null>(null);
  const [history, setHistory] = useState<PredictionRecord[]>([]);

  const previewCoordinates = useMemo(() => getValidCoordinates(formValues), [formValues]);

  const runHealthCheck = useCallback(async () => {
    setIsCheckingHealth(true);
    const result = await checkHealth();
    setHealth(result);
    setIsCheckingHealth(false);
  }, []);

  useEffect(() => {
    void runHealthCheck();
  }, [runHealthCheck]);

  // Lightweight scroll-spy to keep header nav indicator accurate
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          if (id === 'home' || id === 'predictor' || id === 'about') {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((section: 'home' | 'predictor' | 'about') => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleFieldChange = useCallback(
    (key: HousingFeatureKey, value: string) => {
      setFormValues((prev) => ({ ...prev, [key]: value }));
      if (touchedFields[key] || validationErrors[key]) {
        const error = validateField(key, value);
        setValidationErrors((prev) => {
          const next = { ...prev };
          if (error) {
            next[key] = error;
          } else {
            delete next[key];
          }
          return next;
        });
      }
    },
    [touchedFields, validationErrors]
  );

  const handleFieldBlur = useCallback(
    (key: HousingFeatureKey) => {
      setTouchedFields((prev) => ({ ...prev, [key]: true }));
      const error = validateField(key, formValues[key]);
      setValidationErrors((prev) => {
        const next = { ...prev };
        if (error) {
          next[key] = error;
        } else {
          delete next[key];
        }
        return next;
      });
    },
    [formValues]
  );

  const handleApplySample = useCallback((profile: SampleProfile) => {
    setFormValues({ ...profile.values });
    setValidationErrors({});
    setTouchedFields({});
    setApiError(null);
  }, []);

  const handleReset = useCallback(() => {
    setFormValues({ ...EMPTY_FORM_VALUES });
    setValidationErrors({});
    setTouchedFields({});
    setApiError(null);
    setLatestPrediction(null);
  }, []);

  const handleLoadHistoryInputs = useCallback(
    (record: PredictionRecord) => {
      setFormValues({
        MedInc: String(record.inputs.MedInc),
        HouseAge: String(record.inputs.HouseAge),
        AveRooms: String(record.inputs.AveRooms),
        AveBedrms: String(record.inputs.AveBedrms),
        Population: String(record.inputs.Population),
        AveOccup: String(record.inputs.AveOccup),
        Latitude: String(record.inputs.Latitude),
        Longitude: String(record.inputs.Longitude),
      });
      setValidationErrors({});
      setApiError(null);
      setLatestPrediction(record);
      scrollToSection('predictor');
    },
    [scrollToSection]
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (inFlightRef.current) return;

      const errors = validateForm(formValues);
      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors);
        setTouchedFields({
          MedInc: true,
          HouseAge: true,
          AveRooms: true,
          AveBedrms: true,
          Population: true,
          AveOccup: true,
          Latitude: true,
          Longitude: true,
        });
        setApiError(null);
        return;
      }

      inFlightRef.current = true;
      setIsSubmitting(true);
      setApiError(null);

      try {
        const payload = toNumericPayload(formValues);
        const result = await predictHouseValue(payload);

        const timestamp = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });

        const record: PredictionRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          label: `${payload.Latitude.toFixed(2)}°N, ${Math.abs(payload.Longitude).toFixed(2)}°W`,
          timestamp,
          inputs: payload,
          result,
        };

        setLatestPrediction(record);
        setHistory((prev) => [record, ...prev].slice(0, 12));
        setHealth((prev) =>
          prev.state === 'connected'
            ? prev
            : {
                state: 'connected',
                detail: `FastAPI backend responded on ${apiBaseUrl}.`,
                checkedAt: timestamp,
              }
        );
      } catch (err) {
        setLatestPrediction(null);
        if (err instanceof PredictionApiError) {
          setApiError(err.info);
          if (err.info.kind === 'network' || err.info.kind === 'timeout') {
            setHealth({
              state: 'unavailable',
              detail: err.info.message,
              checkedAt: new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }),
            });
          }
        } else {
          setApiError({
            kind: 'unknown',
            title: 'Unexpected Error',
            message: 'An unexpected client error occurred while submitting the prediction request.',
          });
        }
      } finally {
        inFlightRef.current = false;
        setIsSubmitting(false);
      }
    },
    [apiBaseUrl, formValues]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeSection={activeSection}
        health={health}
        isCheckingHealth={isCheckingHealth}
        onRefreshHealth={() => void runHealthCheck()}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          apiBaseUrl={apiBaseUrl}
          onStartEstimate={() => scrollToSection('predictor')}
          onOpenAbout={() => scrollToSection('about')}
        />

        {/* Predictor Workspace Section */}
        <section id="predictor" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-[2.125rem]"
              style={{ textWrap: 'balance' }}
            >
              Neighborhood Valuation Predictor
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Enter eight neighborhood-level statistics to request an estimated median house value
              from the trained Random Forest model.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PredictorForm
                values={formValues}
                errors={validationErrors}
                isSubmitting={isSubmitting}
                onFieldChange={handleFieldChange}
                onFieldBlur={handleFieldBlur}
                onApplySample={handleApplySample}
                onReset={handleReset}
                onSubmit={(e) => void handleSubmit(e)}
              />
            </div>

            <div className="lg:col-span-5">
              <PredictionResultPanel
                apiBaseUrl={apiBaseUrl}
                health={health}
                isCheckingHealth={isCheckingHealth}
                isLoading={isSubmitting}
                error={apiError}
                latestPrediction={latestPrediction}
                previewCoordinates={previewCoordinates}
                onRefreshHealth={() => void runHealthCheck()}
              />
            </div>
          </div>

          <SessionHistory
            records={history}
            onLoadInputs={handleLoadHistoryInputs}
            onClearHistory={handleClearHistory}
          />
        </section>

        <AboutSection apiBaseUrl={apiBaseUrl} />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
