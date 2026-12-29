import { FeatureMetadata, HousingFormValues, SampleProfile } from '../types/housing';

export const EMPTY_FORM_VALUES: HousingFormValues = {
  MedInc: '',
  HouseAge: '',
  AveRooms: '',
  AveBedrms: '',
  Population: '',
  AveOccup: '',
  Latitude: '',
  Longitude: '',
};

export const FEATURE_LIST: FeatureMetadata[] = [
  {
    key: 'MedInc',
    label: 'Median income',
    description: 'Median income in the neighborhood, measured in tens of thousands of USD.',
    helperText: 'Example: 8.3 represents $83,000 median annual household income.',
    unit: '×$10,000 USD',
    placeholder: 'e.g. 8.30',
    step: '0.01',
    min: 0,
    minExclusive: true,
    group: 'economic',
  },
  {
    key: 'HouseAge',
    label: 'Median house age',
    description: 'Median house age in years.',
    helperText: 'Typical California census block groups range from 1 to 52 years.',
    unit: 'Years',
    placeholder: 'e.g. 41',
    step: '1',
    min: 0,
    minExclusive: true,
    group: 'economic',
  },
  {
    key: 'AveRooms',
    label: 'Average rooms',
    description: 'Average number of rooms per household.',
    helperText: 'Total rooms divided by households across the block group.',
    unit: 'Rooms / household',
    placeholder: 'e.g. 6.98',
    step: '0.01',
    min: 0,
    minExclusive: true,
    group: 'household',
  },
  {
    key: 'AveBedrms',
    label: 'Average bedrooms',
    description: 'Average number of bedrooms per household.',
    helperText: 'Total bedrooms divided by households; typically between 0.8 and 2.5.',
    unit: 'Bedrooms / household',
    placeholder: 'e.g. 1.02',
    step: '0.01',
    min: 0,
    minExclusive: true,
    group: 'household',
  },
  {
    key: 'Population',
    label: 'Population',
    description: 'Neighborhood population.',
    helperText: 'Total residents counted in the block group.',
    unit: 'Residents',
    placeholder: 'e.g. 322',
    step: '1',
    min: 0,
    minExclusive: true,
    group: 'household',
  },
  {
    key: 'AveOccup',
    label: 'Average occupancy',
    description: 'Average household occupancy.',
    helperText: 'Average number of people living in each household.',
    unit: 'People / household',
    placeholder: 'e.g. 2.55',
    step: '0.01',
    min: 0,
    minExclusive: true,
    group: 'household',
  },
  {
    key: 'Latitude',
    label: 'Latitude',
    description: 'Geographic latitude.',
    helperText: 'Valid California range: 32.0 to 42.0 °N.',
    unit: '°N (32 – 42)',
    placeholder: 'e.g. 37.88',
    step: '0.01',
    min: 32,
    max: 42,
    group: 'location',
  },
  {
    key: 'Longitude',
    label: 'Longitude',
    description: 'Geographic longitude.',
    helperText: 'Valid California range: -125.0 to -114.0 (decimal degrees).',
    unit: 'deg (-125 – -114)',
    placeholder: 'e.g. -122.23',
    step: '0.01',
    min: -125,
    max: -114,
    group: 'location',
  },
];

export const FEATURE_GROUPS: Array<{
  id: 'economic' | 'household' | 'location';
  title: string;
  description: string;
}> = [
  {
    id: 'economic',
    title: '01. Income & Housing Age',
    description: 'Aggregate earning level and median age of dwellings in the block group.',
  },
  {
    id: 'household',
    title: '02. Structure & Occupancy',
    description: 'Per-household room averages, resident count, and occupancy density.',
  },
  {
    id: 'location',
    title: '03. Geographic Coordinates',
    description: 'Latitude and longitude bounds within California (32° to 42°N, -125° to -114°).',
  },
];

// Input-only sample profiles for testing the live FastAPI endpoint.
// No prediction values are stored or generated client-side.
export const SAMPLE_PROFILES: SampleProfile[] = [
  {
    id: 'berkeley-hills',
    name: 'East Bay Area',
    region: '37.88°N, 122.23°W',
    description: 'High-income, established hillside neighborhood near Berkeley.',
    values: {
      MedInc: '8.3',
      HouseAge: '41',
      AveRooms: '6.98',
      AveBedrms: '1.02',
      Population: '322',
      AveOccup: '2.55',
      Latitude: '37.88',
      Longitude: '-122.23',
    },
  },
  {
    id: 'central-valley',
    name: 'Central Valley',
    region: '36.74°N, 119.78°W',
    description: 'Moderate-income inland neighborhood representative of Fresno County.',
    values: {
      MedInc: '3.15',
      HouseAge: '28',
      AveRooms: '5.12',
      AveBedrms: '1.05',
      Population: '1480',
      AveOccup: '3.08',
      Latitude: '36.74',
      Longitude: '-119.78',
    },
  },
  {
    id: 'coastal-socal',
    name: 'Coastal Southern CA',
    region: '33.75°N, 118.19°W',
    description: 'Dense coastal neighborhood profile in Southern California.',
    values: {
      MedInc: '4.85',
      HouseAge: '34',
      AveRooms: '4.92',
      AveBedrms: '1.08',
      Population: '1120',
      AveOccup: '2.76',
      Latitude: '33.75',
      Longitude: '-118.19',
    },
  },
];

export const CALIFORNIA_REFERENCE_CITIES = [
  { name: 'Sacramento', lat: 38.58, lon: -121.49 },
  { name: 'San Francisco', lat: 37.77, lon: -122.42 },
  { name: 'San Jose', lat: 37.34, lon: -121.89 },
  { name: 'Fresno', lat: 36.74, lon: -119.79 },
  { name: 'Los Angeles', lat: 34.05, lon: -118.24 },
  { name: 'San Diego', lat: 32.72, lon: -117.16 },
];

// Simplified California polygon in lon/lat space for clean coordinate plot context
export const CALIFORNIA_OUTLINE: Array<[number, number]> = [
  [-124.21, 42.0],
  [-120.0, 42.0],
  [-120.0, 39.0],
  [-114.63, 35.0],
  [-114.13, 34.31],
  [-114.72, 32.72],
  [-117.12, 32.53],
  [-117.3, 33.15],
  [-118.4, 33.9],
  [-119.2, 34.25],
  [-120.47, 34.45],
  [-120.65, 35.1],
  [-121.9, 36.3],
  [-122.45, 37.75],
  [-123.0, 38.2],
  [-123.75, 39.0],
  [-124.35, 40.4],
  [-124.15, 41.75],
  [-124.21, 42.0],
];
