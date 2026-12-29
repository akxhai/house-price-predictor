import { FormEvent } from 'react';
import { Info, Loader2, RotateCcw, Send } from 'lucide-react';
import { FEATURE_GROUPS, FEATURE_LIST, SAMPLE_PROFILES } from '../constants/features';
import {
  HousingFeatureKey,
  HousingFormValues,
  SampleProfile,
  ValidationErrors,
} from '../types/housing';

interface PredictorFormProps {
  values: HousingFormValues;
  errors: ValidationErrors;
  isSubmitting: boolean;
  onFieldChange: (key: HousingFeatureKey, value: string) => void;
  onFieldBlur: (key: HousingFeatureKey) => void;
  onApplySample: (profile: SampleProfile) => void;
  onReset: () => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function PredictorForm({
  values,
  errors,
  isSubmitting,
  onFieldChange,
  onFieldBlur,
  onApplySample,
  onReset,
  onSubmit,
}: PredictorFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      aria-label="California housing neighborhood feature form"
    >
      {/* Form Header & Sample Loader */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900">
            Neighborhood Feature Inputs
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            All eight numeric features are required before calling the prediction API.
          </p>
        </div>
      </div>

      {/* Statistical Note */}
      <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
        <p>
          These inputs represent <strong className="font-semibold text-slate-800">neighborhood-level census block group statistics</strong>, not attributes of a single individual property.
        </p>
      </div>

      {/* Optional Sample Input Presets (Inputs Only) */}
      <div className="mt-5">
        <p className="text-xs font-medium text-slate-500">
          Load sample input values (does not generate a prediction):
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SAMPLE_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              disabled={isSubmitting}
              onClick={() => onApplySample(profile)}
              title={profile.description}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-600 hover:bg-teal-50/60 hover:text-teal-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-1"
            >
              {profile.name}
            </button>
          ))}
        </div>
      </div>

      {/* Feature Groups */}
      <div className="mt-7 space-y-8">
        {FEATURE_GROUPS.map((group) => {
          const groupFields = FEATURE_LIST.filter((f) => f.group === group.id);
          return (
            <fieldset key={group.id} className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
              <legend className="font-display text-sm font-semibold text-slate-900">
                {group.title}
              </legend>
              <p className="mt-1 text-xs text-slate-500">{group.description}</p>

              <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                {groupFields.map((field) => {
                  const fieldError = errors[field.key];
                  const inputId = `field-${field.key}`;
                  const descId = `desc-${field.key}`;
                  const errId = `err-${field.key}`;

                  return (
                    <div key={field.key} className="flex flex-col">
                      <label
                        htmlFor={inputId}
                        className="flex items-baseline justify-between gap-2 text-sm font-medium text-slate-900"
                      >
                        <span>
                          <span className="font-mono text-xs font-semibold text-teal-800">
                            {field.key}
                          </span>
                          <span aria-hidden="true" className="mx-1.5 text-slate-300">
                            ·
                          </span>
                          <span>{field.label}</span>
                        </span>
                        <span className="text-[11px] font-normal text-slate-500 whitespace-nowrap shrink-0">
                          {field.unit}
                        </span>
                      </label>

                      <input
                        id={inputId}
                        name={field.key}
                        type="number"
                        inputMode="decimal"
                        step={field.step}
                        min={field.min}
                        max={field.max}
                        required
                        disabled={isSubmitting}
                        value={values[field.key]}
                        placeholder={field.placeholder}
                        onChange={(e) => onFieldChange(field.key, e.target.value)}
                        onBlur={() => onFieldBlur(field.key)}
                        aria-invalid={Boolean(fieldError)}
                        aria-describedby={fieldError ? `${descId} ${errId}` : descId}
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 ${
                          fieldError
                            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                            : 'border-slate-300 hover:border-slate-400 focus:border-teal-600 focus:ring-teal-100'
                        }`}
                      />

                      <p id={descId} className="mt-1.5 text-xs leading-snug text-slate-500">
                        {field.description} {field.helperText}
                      </p>

                      {fieldError && (
                        <p
                          id={errId}
                          role="alert"
                          className="mt-1 text-xs font-medium text-rose-700"
                        >
                          {fieldError}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      {/* Form Actions */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onReset}
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-wait disabled:bg-teal-700/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Estimating Value...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Predict House Value</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
