import { AlertCircle, CheckCircle2, RefreshCw, TrendingUp, WifiOff } from 'lucide-react';
import { ApiErrorInfo, HealthCheckResult, PredictionRecord } from '../types/housing';
import { formatCurrencyUSD, formatRawValue } from '../utils/validation';
import { CaliforniaMapPlot } from './CaliforniaMapPlot';

interface PredictionResultPanelProps {
  apiBaseUrl: string;
  health: HealthCheckResult;
  isCheckingHealth: boolean;
  isLoading: boolean;
  error: ApiErrorInfo | null;
  latestPrediction: PredictionRecord | null;
  previewCoordinates: { lat: number; lon: number } | null;
  onRefreshHealth: () => void;
}

export function PredictionResultPanel({
  apiBaseUrl,
  health,
  isCheckingHealth,
  isLoading,
  error,
  latestPrediction,
  previewCoordinates,
  onRefreshHealth,
}: PredictionResultPanelProps) {
  const mapCoords = latestPrediction
    ? { lat: latestPrediction.inputs.Latitude, lon: latestPrediction.inputs.Longitude }
    : previewCoordinates;

  const mapLabel = latestPrediction ? 'Predicted location' : 'Input preview';

  return (
    <aside className="space-y-6 lg:sticky lg:top-24" aria-live="polite">
      {/* Main Result Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <h3 className="font-display text-lg font-semibold text-slate-900">
            Valuation Output
          </h3>
          <span className="text-xs font-medium text-slate-500">
            Live FastAPI Response
          </span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="py-8" role="status" aria-label="Requesting prediction from FastAPI backend">
            <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
            <div className="mt-3 h-11 w-64 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
              <div>
                <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-5 w-28 animate-pulse rounded bg-slate-200" />
              </div>
              <div>
                <div className="h-3 w-20 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-5 w-16 animate-pulse rounded bg-slate-200" />
              </div>
            </div>
            <p className="mt-6 text-xs text-slate-500">
              Querying <span className="font-mono">{apiBaseUrl}/api/v1/predict</span>...
            </p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-rose-200 bg-rose-50/70 p-5 text-slate-900"
          >
            <div className="flex items-start gap-3">
              {error.kind === 'network' || error.kind === 'timeout' ? (
                <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
              )}
              <div className="min-w-0 flex-1">
                <h4 className="font-display text-sm font-semibold text-rose-900">
                  {error.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-rose-800">
                  {error.message}
                </p>

                {error.fieldErrors && error.fieldErrors.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-rose-200 pt-3 text-xs text-rose-900">
                    {error.fieldErrors.map((item, idx) => (
                      <li key={`${item.field}-${idx}`} className="flex flex-wrap gap-1.5">
                        <span className="font-mono font-semibold">{item.field}:</span>
                        <span>{item.message}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-3 text-xs text-rose-800/90">
                  No estimated price is displayed when an API request fails.
                </p>

                {(error.kind === 'network' || error.kind === 'timeout') && (
                  <button
                    type="button"
                    onClick={onRefreshHealth}
                    disabled={isCheckingHealth}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-rose-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-rose-800 transition-colors hover:bg-rose-50 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${isCheckingHealth ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>Retry Health Check</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Success State */}
        {!isLoading && !error && latestPrediction && (
          <div className="mt-6">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Prediction returned</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-500">{latestPrediction.timestamp}</span>
            </div>

            <p className="mt-4 text-xs font-medium text-slate-500">
              Predicted Median House Value ({latestPrediction.result.currency})
            </p>
            <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-[2.65rem]">
              {formatCurrencyUSD(
                latestPrediction.result.predicted_price_usd,
                latestPrediction.result.currency
              )}
            </p>

            {/* Raw API Output Details */}
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Raw <span className="font-mono">predicted_value</span>
                </dt>
                <dd className="mt-1 font-mono text-base font-medium text-slate-900 tabular-nums">
                  {formatRawValue(latestPrediction.result.predicted_value)}
                </dd>
                <p className="mt-0.5 text-[11px] text-slate-500">In $100,000 units</p>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Currency</dt>
                <dd className="mt-1 font-mono text-base font-medium text-slate-900">
                  {latestPrediction.result.currency}
                </dd>
                <p className="mt-0.5 text-[11px] text-slate-500">Converted median price</p>
              </div>
            </dl>

            {/* Submitted Inputs Snapshot */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="font-display text-xs font-semibold text-slate-800">
                Submitted Neighborhood Features
              </h4>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">MedInc</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.MedInc}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">HouseAge</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.HouseAge} yrs
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">AveRooms</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.AveRooms}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">AveBedrms</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.AveBedrms}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">Population</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.Population.toLocaleString('en-US')}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">AveOccup</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.AveOccup}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">Latitude</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.Latitude}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-mono text-slate-500">Longitude</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {latestPrediction.inputs.Longitude}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              Estimate reflects a historical statistical median for the entered block-group
              characteristics and is not a live property appraisal.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && !latestPrediction && (
          <div className="py-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </div>
            <h4 className="mt-4 font-display text-base font-semibold text-slate-900">
              Ready for a valuation request
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Complete the eight neighborhood-level features and select{' '}
              <strong className="font-semibold text-slate-800">Predict House Value</strong> to
              query your live FastAPI Random Forest model.
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
              <p>
                Backend status:{' '}
                <span
                  className={
                    health.state === 'connected'
                      ? 'font-medium text-emerald-700'
                      : health.state === 'checking'
                        ? 'font-medium text-slate-700'
                        : 'font-medium text-rose-700'
                  }
                >
                  {health.state === 'connected'
                    ? 'Connected'
                    : health.state === 'checking'
                      ? 'Checking...'
                      : 'Unavailable'}
                </span>
              </p>
              {health.detail && <p className="mt-1 leading-relaxed">{health.detail}</p>}
            </div>
          </div>
        )}
      </div>

      {/* Coordinate Plot Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <CaliforniaMapPlot coordinates={mapCoords} label={mapLabel} />
      </div>
    </aside>
  );
}
