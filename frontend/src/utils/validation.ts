import { FEATURE_LIST } from '../constants/features';
import {
  HousingFeatureKey,
  HousingFeatures,
  HousingFormValues,
  ValidationErrors,
} from '../types/housing';

export function validateField(key: HousingFeatureKey, rawValue: string): string | undefined {
  const trimmed = rawValue.trim();
  const meta = FEATURE_LIST.find((f) => f.key === key);
  if (!meta) return undefined;

  if (trimmed === '') {
    return `${meta.key} is required.`;
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return `Enter a valid number for ${meta.key}.`;
  }

  if (key === 'Latitude') {
    if (parsed < 32 || parsed > 42) {
      return 'Latitude must be between 32 and 42.';
    }
    return undefined;
  }

  if (key === 'Longitude') {
    if (parsed < -125 || parsed > -114) {
      return 'Longitude must be between -125 and -114.';
    }
    return undefined;
  }

  if (parsed <= 0) {
    return `${meta.key} must be a positive number greater than 0.`;
  }

  return undefined;
}

export function validateForm(values: HousingFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  for (const meta of FEATURE_LIST) {
    const error = validateField(meta.key, values[meta.key]);
    if (error) {
      errors[meta.key] = error;
    }
  }
  return errors;
}

export function toNumericPayload(values: HousingFormValues): HousingFeatures {
  return {
    MedInc: Number(values.MedInc),
    HouseAge: Number(values.HouseAge),
    AveRooms: Number(values.AveRooms),
    AveBedrms: Number(values.AveBedrms),
    Population: Number(values.Population),
    AveOccup: Number(values.AveOccup),
    Latitude: Number(values.Latitude),
    Longitude: Number(values.Longitude),
  };
}

export function formatCurrencyUSD(value: number, currency = 'USD'): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
}

export function formatRawValue(value: number): string {
  return value.toFixed(6);
}

export function getValidCoordinates(
  values: HousingFormValues
): { lat: number; lon: number } | null {
  const latStr = values.Latitude.trim();
  const lonStr = values.Longitude.trim();
  if (!latStr || !lonStr) return null;

  const lat = Number(latStr);
  const lon = Number(lonStr);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < 32 || lat > 42 || lon < -125 || lon > -114) return null;
  return { lat, lon };
}
