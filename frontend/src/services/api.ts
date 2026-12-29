import {
  ApiErrorInfo,
  FastApiValidationItem,
  HealthCheckResult,
  HousingFeatures,
  PredictionResponse,
} from '../types/housing';

const DEFAULT_API_BASE_URL = 'http://127.0.0.1:8000';
const HEALTH_TIMEOUT_MS = 4500;
const PREDICT_TIMEOUT_MS = 15000;

export function getApiBaseUrl(): string {
  const envUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
  const raw = envUrl && envUrl.trim().length > 0 ? envUrl.trim() : DEFAULT_API_BASE_URL;
  return raw.replace(/\/+$/, '');
}

export class PredictionApiError extends Error {
  public readonly info: ApiErrorInfo;

  constructor(info: ApiErrorInfo) {
    super(info.message);
    this.name = 'PredictionApiError';
    this.info = info;
  }
}

function parseFastApiDetail(body: unknown): {
  summary: string;
  fieldErrors: Array<{ field: string; message: string }>;
} {
  const fieldErrors: Array<{ field: string; message: string }> = [];

  if (body && typeof body === 'object' && 'detail' in body) {
    const detail = (body as { detail: unknown }).detail;

    if (typeof detail === 'string' && detail.trim()) {
      return { summary: detail.trim(), fieldErrors };
    }

    if (Array.isArray(detail)) {
      for (const item of detail as FastApiValidationItem[]) {
        const loc = Array.isArray(item.loc)
          ? item.loc
              .filter((part) => part !== 'body' && part !== 'query' && part !== 'path')
              .join('.')
          : 'input';
        const msg = item.msg ?? 'Invalid value';
        fieldErrors.push({ field: loc || 'input', message: msg });
      }
      if (fieldErrors.length > 0) {
        return {
          summary: `The API rejected ${fieldErrors.length} field${fieldErrors.length === 1 ? '' : 's'}. Review the validation details below.`,
          fieldErrors,
        };
      }
    }
  }

  return {
    summary: 'The backend rejected the submitted input values. Verify all eight fields and try again.',
    fieldErrors,
  };
}

function isValidPredictionPayload(data: unknown): data is PredictionResponse {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.predicted_value === 'number' &&
    Number.isFinite(candidate.predicted_value) &&
    typeof candidate.predicted_price_usd === 'number' &&
    Number.isFinite(candidate.predicted_price_usd) &&
    typeof candidate.currency === 'string'
  );
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function checkHealth(): Promise<HealthCheckResult> {
  const baseUrl = getApiBaseUrl();
  const checkedAt = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  try {
    const response = await fetchWithTimeout(
      `${baseUrl}/health`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      },
      HEALTH_TIMEOUT_MS
    );

    if (!response.ok) {
      return {
        state: 'unavailable',
        detail: `Health endpoint returned HTTP ${response.status}.`,
        checkedAt,
      };
    }

    return {
      state: 'connected',
      detail: `FastAPI backend responded on ${baseUrl}.`,
      checkedAt,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        state: 'unavailable',
        detail: `Connection to ${baseUrl} timed out.`,
        checkedAt,
      };
    }
    return {
      state: 'unavailable',
      detail: `Unable to reach ${baseUrl}. Confirm the FastAPI server is running with CORS enabled.`,
      checkedAt,
    };
  }
}

export async function predictHouseValue(payload: HousingFeatures): Promise<PredictionResponse> {
  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}/api/v1/predict`;

  let response: Response;
  try {
    response = await fetchWithTimeout(
      endpoint,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      },
      PREDICT_TIMEOUT_MS
    );
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new PredictionApiError({
        kind: 'timeout',
        title: 'Request Timed Out',
        message: `The FastAPI backend at ${baseUrl} did not respond within ${PREDICT_TIMEOUT_MS / 1000} seconds. No estimate was generated.`,
      });
    }
    throw new PredictionApiError({
      kind: 'network',
      title: 'Backend Unavailable',
      message: `Could not reach the FastAPI server at ${baseUrl}. Ensure the backend is running, accessible from your browser, and configured with CORS enabled.`,
    });
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (response.status === 422) {
    const parsed = parseFastApiDetail(body);
    throw new PredictionApiError({
      kind: 'validation',
      status: 422,
      title: 'Validation Error (HTTP 422)',
      message: parsed.summary,
      fieldErrors: parsed.fieldErrors,
    });
  }

  if (response.status >= 500) {
    const serverDetail =
      body &&
      typeof body === 'object' &&
      'detail' in body &&
      typeof (body as { detail: unknown }).detail === 'string'
        ? (body as { detail: string }).detail
        : 'An unexpected error occurred while running the Random Forest model on the server.';
    throw new PredictionApiError({
      kind: 'server',
      status: response.status,
      title: `Server Error (HTTP ${response.status})`,
      message: serverDetail,
    });
  }

  if (!response.ok) {
    throw new PredictionApiError({
      kind: 'unknown',
      status: response.status,
      title: `Request Failed (HTTP ${response.status})`,
      message: `The backend returned an unexpected status (${response.status}). No prediction was generated.`,
    });
  }

  if (!isValidPredictionPayload(body)) {
    throw new PredictionApiError({
      kind: 'server',
      status: response.status,
      title: 'Invalid Response Format',
      message:
        'The backend response did not include numeric predicted_value, predicted_price_usd, and currency fields.',
    });
  }

  return body;
}
