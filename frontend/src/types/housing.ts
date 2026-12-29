export interface HousingFeatures {
  MedInc: number;
  HouseAge: number;
  AveRooms: number;
  AveBedrms: number;
  Population: number;
  AveOccup: number;
  Latitude: number;
  Longitude: number;
}

export type HousingFeatureKey = keyof HousingFeatures;

export type HousingFormValues = Record<HousingFeatureKey, string>;

export type ValidationErrors = Partial<Record<HousingFeatureKey, string>>;

export interface PredictionResponse {
  predicted_value: number;
  predicted_price_usd: number;
  currency: string;
}

export interface PredictionRecord {
  id: string;
  label: string;
  timestamp: string;
  inputs: HousingFeatures;
  result: PredictionResponse;
}

export type HealthConnectionState = 'checking' | 'connected' | 'unavailable';

export interface HealthCheckResult {
  state: HealthConnectionState;
  detail?: string;
  checkedAt: string;
}

export type ApiErrorKind = 'validation' | 'server' | 'network' | 'timeout' | 'unknown';

export interface FastApiValidationItem {
  loc?: Array<string | number>;
  msg?: string;
  type?: string;
}

export interface ApiErrorInfo {
  kind: ApiErrorKind;
  status?: number;
  title: string;
  message: string;
  fieldErrors?: Array<{ field: string; message: string }>;
}

export interface FeatureMetadata {
  key: HousingFeatureKey;
  label: string;
  description: string;
  helperText: string;
  unit: string;
  placeholder: string;
  step: string;
  min?: number;
  max?: number;
  minExclusive?: boolean;
  group: 'economic' | 'household' | 'location';
}

export interface SampleProfile {
  id: string;
  name: string;
  region: string;
  description: string;
  values: HousingFormValues;
}
