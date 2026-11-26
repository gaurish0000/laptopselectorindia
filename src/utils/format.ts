import { FilterState, Laptop } from '../types/laptop';

export const PRICE_MIN_LIMIT = 25000;
export const PRICE_MAX_LIMIT = 450000;
export const PRICE_STEP = 5000;

export const DEFAULT_FILTERS: FilterState = {
  search: '',
  brands: [],
  priceMin: PRICE_MIN_LIMIT,
  priceMax: PRICE_MAX_LIMIT,
  cpuBrands: [],
  minRamGB: null,
  minStorageGB: null,
  gpuCategories: [],
  displayPanels: [],
  screenSizeBucket: 'all',
  minRefreshHz: null,
  maxWeightKg: null,
  os: 'all',
  purposeFilter: null,
  sortBy: 'recommended',
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return inrFormatter.format(Math.round(amount));
}

export function formatCompactINR(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    const formatted = Number.isInteger(lakhs) ? lakhs.toFixed(0) : lakhs.toFixed(1).replace(/\.0$/, '');
    return `₹${formatted}L`;
  }
  return `₹${Math.round(amount / 1000)}k`;
}

export function formatStorage(gb: number): string {
  if (gb >= 1000) {
    const tb = gb / 1024;
    if (Math.abs(tb - Math.round(tb)) < 0.05) {
      return `${Math.round(tb)} TB`;
    }
    return `${(gb / 1000).toFixed(0)} TB`;
  }
  return `${gb} GB`;
}

export function clampPriceRange(minVal: number, maxVal: number): [number, number] {
  const safeMin = Number.isFinite(minVal)
    ? Math.max(PRICE_MIN_LIMIT, Math.min(PRICE_MAX_LIMIT - PRICE_STEP, minVal))
    : PRICE_MIN_LIMIT;
  const safeMax = Number.isFinite(maxVal)
    ? Math.max(PRICE_MIN_LIMIT + PRICE_STEP, Math.min(PRICE_MAX_LIMIT, maxVal))
    : PRICE_MAX_LIMIT;
  if (safeMin > safeMax - PRICE_STEP) {
    return [Math.max(PRICE_MIN_LIMIT, safeMax - PRICE_STEP), safeMax];
  }
  return [safeMin, safeMax];
}

export function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Gracefully ignore storage quota or private-mode restrictions
  }
}

export function filterAndSortLaptops(laptops: Laptop[], filters: FilterState): Laptop[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = laptops.filter((item) => {
    if (item.priceINR < filters.priceMin || item.priceINR > filters.priceMax) {
      return false;
    }

    if (filters.brands.length > 0 && !filters.brands.includes(item.brand)) {
      return false;
    }

    if (filters.cpuBrands.length > 0 && !filters.cpuBrands.includes(item.cpuBrand)) {
      return false;
    }

    if (filters.minRamGB !== null && item.ramGB < filters.minRamGB) {
      return false;
    }

    if (filters.minStorageGB !== null && item.storageGB < filters.minStorageGB) {
      return false;
    }

    if (filters.gpuCategories.length > 0 && !filters.gpuCategories.includes(item.gpuCategory)) {
      return false;
    }

    if (filters.displayPanels.length > 0 && !filters.displayPanels.includes(item.displayPanel)) {
      return false;
    }

    if (filters.screenSizeBucket === 'compact' && item.displaySize >= 14.5) {
      return false;
    }
    if (filters.screenSizeBucket === 'standard' && (item.displaySize < 14.5 || item.displaySize > 16.2)) {
      return false;
    }
    if (filters.screenSizeBucket === 'large' && item.displaySize <= 16.2) {
      return false;
    }

    if (filters.minRefreshHz !== null && item.refreshRateHz < filters.minRefreshHz) {
      return false;
    }

    if (filters.maxWeightKg !== null && item.weightKg > filters.maxWeightKg) {
      return false;
    }

    if (filters.os !== 'all' && item.os !== filters.os) {
      return false;
    }

    if (filters.purposeFilter && !item.bestFor.includes(filters.purposeFilter)) {
      return false;
    }

    if (query.length > 0) {
      const searchable = [
        item.brand,
        item.series,
        item.name,
        item.processor,
        item.gpu,
        item.displayPanel,
        item.os,
        `${item.ramGB}gb`,
        formatStorage(item.storageGB),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.priceINR - b.priceINR);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.priceINR - a.priceINR);
      break;
    case 'weight-asc':
      sorted.sort((a, b) => a.weightKg - b.weightKg);
      break;
    case 'battery-desc':
      sorted.sort((a, b) => b.batteryHours - a.batteryHours);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => {
        if (b.releaseYear !== a.releaseYear) return b.releaseYear - a.releaseYear;
        return a.priceINR - b.priceINR;
      });
      break;
  }

  return sorted;
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.search.trim().length > 0) count++;
  if (filters.brands.length > 0) count++;
  if (filters.priceMin > PRICE_MIN_LIMIT || filters.priceMax < PRICE_MAX_LIMIT) count++;
  if (filters.cpuBrands.length > 0) count++;
  if (filters.minRamGB !== null) count++;
  if (filters.minStorageGB !== null) count++;
  if (filters.gpuCategories.length > 0) count++;
  if (filters.displayPanels.length > 0) count++;
  if (filters.screenSizeBucket !== 'all') count++;
  if (filters.minRefreshHz !== null) count++;
  if (filters.maxWeightKg !== null) count++;
  if (filters.os !== 'all') count++;
  if (filters.purposeFilter !== null) count++;
  return count;
}
