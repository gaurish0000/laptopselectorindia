export type BrandName =
  | 'Apple'
  | 'Dell'
  | 'HP'
  | 'Lenovo'
  | 'ASUS'
  | 'Acer'
  | 'MSI'
  | 'Samsung'
  | 'Microsoft'
  | 'LG'
  | 'Gigabyte'
  | 'Infinix'
  | 'Honor'
  | 'Tecno'
  | 'Zebronics';

export type CpuBrand = 'Apple' | 'Intel' | 'AMD' | 'Qualcomm';

export type GpuCategory =
  | 'Integrated'
  | 'Entry Dedicated'
  | 'Midrange Dedicated'
  | 'High-End Dedicated'
  | 'Flagship Dedicated';

export type DisplayPanel = 'OLED' | 'Mini-LED' | 'Liquid Retina' | 'IPS';

export type OperatingSystem = 'macOS' | 'Windows 11';

export type LaptopFormFactor =
  | 'ultrabook'
  | 'pro_creator'
  | 'gaming_stealth'
  | 'convertible'
  | 'business';

export type PurposeId =
  | 'student-everyday'
  | 'software-dev'
  | 'ai-ml-data'
  | 'creative-video'
  | 'design-3d'
  | 'gaming-esports'
  | 'business-travel'
  | 'budget-home';

export type PortabilityPreference = 'any' | 'ultralight' | 'balanced' | 'desktop-replacement';
export type OsPreference = 'any' | 'Windows 11' | 'macOS';

export interface Laptop {
  id: string;
  brand: BrandName;
  series: string;
  name: string;
  releaseYear: number;
  priceINR: number;
  imageCategory: LaptopFormFactor;
  processor: string;
  cpuBrand: CpuBrand;
  cpuTier: 'Entry' | 'Mainstream' | 'Performance' | 'Workstation';
  ramGB: number;
  ramType: string;
  storageGB: number;
  storageType: string;
  gpu: string;
  gpuCategory: GpuCategory;
  vramGB?: number;
  displaySize: number;
  displayPanel: DisplayPanel;
  displayResolution: string;
  refreshRateHz: number;
  brightnessNits: number;
  colorGamut: string;
  weightKg: number;
  batteryWh: number;
  batteryHours: number;
  os: OperatingSystem;
  ports: string;
  wifi: string;
  indiaAvailability: string;
  bestFor: PurposeId[];
  highlights: string[];
  considerations: string[];
}

export type SortOption =
  | 'recommended'
  | 'price-asc'
  | 'price-desc'
  | 'weight-asc'
  | 'battery-desc';

export interface FilterState {
  search: string;
  brands: BrandName[];
  priceMin: number;
  priceMax: number;
  cpuBrands: CpuBrand[];
  minRamGB: number | null;
  minStorageGB: number | null;
  gpuCategories: GpuCategory[];
  displayPanels: DisplayPanel[];
  screenSizeBucket: 'all' | 'compact' | 'standard' | 'large';
  minRefreshHz: number | null;
  maxWeightKg: number | null;
  os: 'all' | OperatingSystem;
  purposeFilter: PurposeId | null;
  sortBy: SortOption;
}

export interface SpecBlueprintItem {
  label: string;
  recommended: string;
  minimum: string;
  reasoning: string;
}

export interface PurposeBlueprint {
  id: PurposeId;
  title: string;
  shortTitle: string;
  tagline: string;
  typicalBudgetINR: [number, number];
  summary: string;
  specs: SpecBlueprintItem[];
  watchOutFor: string[];
  recommendedFilter: Partial<FilterState>;
}

export interface BrandMeta {
  name: BrandName;
  origin: string;
  flagshipLines: string;
  indiaPresence: string;
}
