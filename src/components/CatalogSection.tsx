import React, { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  BrandName,
  CpuBrand,
  DisplayPanel,
  FilterState,
  GpuCategory,
  Laptop,
  OperatingSystem,
  SortOption,
} from '../types/laptop';
import { INDIA_BRANDS } from '../data/laptops';
import { PURPOSE_BLUEPRINTS } from '../data/purposes';
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  formatINR,
  PRICE_MAX_LIMIT,
  PRICE_MIN_LIMIT,
} from '../utils/format';
import { PriceRangeBar } from './PriceRangeBar';
import { LaptopCard } from './LaptopCard';

interface CatalogSectionProps {
  allLaptops: Laptop[];
  filteredLaptops: Laptop[];
  filters: FilterState;
  compareIds: string[];
  onUpdateFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  onInspectLaptop: (laptop: Laptop) => void;
  onToggleCompare: (laptopId: string) => void;
}

const CPU_BRANDS: CpuBrand[] = ['Apple', 'Intel', 'AMD', 'Qualcomm'];
const RAM_OPTIONS = [8, 16, 24, 32, 64];
const STORAGE_OPTIONS = [
  { gb: 256, label: '256 GB+' },
  { gb: 512, label: '512 GB+' },
  { gb: 1024, label: '1 TB+' },
  { gb: 2048, label: '2 TB+' },
];
const GPU_CATEGORIES: GpuCategory[] = [
  'Integrated',
  'Entry Dedicated',
  'Midrange Dedicated',
  'High-End Dedicated',
  'Flagship Dedicated',
];
const DISPLAY_PANELS: DisplayPanel[] = ['OLED', 'Mini-LED', 'Liquid Retina', 'IPS'];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  allLaptops,
  filteredLaptops,
  filters,
  compareIds,
  onUpdateFilters,
  onResetFilters,
  onInspectLaptop,
  onToggleCompare,
}) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const laptop of allLaptops) {
      map[laptop.brand] = (map[laptop.brand] || 0) + 1;
    }
    return map;
  }, [allLaptops]);

  const toggleBrand = (brand: BrandName) => {
    const exists = filters.brands.includes(brand);
    const nextBrands = exists
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onUpdateFilters({ ...filters, brands: nextBrands });
  };

  const toggleCpuBrand = (cpu: CpuBrand) => {
    const exists = filters.cpuBrands.includes(cpu);
    const next = exists
      ? filters.cpuBrands.filter((c) => c !== cpu)
      : [...filters.cpuBrands, cpu];
    onUpdateFilters({ ...filters, cpuBrands: next });
  };

  const toggleGpuCategory = (gpu: GpuCategory) => {
    const exists = filters.gpuCategories.includes(gpu);
    const next = exists
      ? filters.gpuCategories.filter((g) => g !== gpu)
      : [...filters.gpuCategories, gpu];
    onUpdateFilters({ ...filters, gpuCategories: next });
  };

  const togglePanel = (panel: DisplayPanel) => {
    const exists = filters.displayPanels.includes(panel);
    const next = exists
      ? filters.displayPanels.filter((p) => p !== panel)
      : [...filters.displayPanels, panel];
    onUpdateFilters({ ...filters, displayPanels: next });
  };

  const renderFilterSidebarContent = () => (
    <div className="space-y-7">
      {/* 1. Price Range Block */}
      <PriceRangeBar
        priceMin={filters.priceMin}
        priceMax={filters.priceMax}
        allLaptops={allLaptops}
        onChange={(min, max) => onUpdateFilters({ ...filters, priceMin: min, priceMax: max })}
      />

      {/* 2. Brands Available in India */}
      <div className="pt-6 border-t border-[#E5E7EB]">
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-xs font-semibold text-[#111315]">
            Brands in India ({INDIA_BRANDS.length})
          </span>
          {filters.brands.length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateFilters({ ...filters, brands: [] })}
              className="text-xs text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {INDIA_BRANDS.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => toggleBrand(brand.name)}
                aria-pressed={checked}
                className={`flex items-center justify-between gap-1 px-2.5 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                <span className="truncate font-medium">{brand.name}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums shrink-0 ${
                    checked ? 'text-[#D1D5DB]' : 'text-[#9CA3AF]'
                  }`}
                >
                  {brandCounts[brand.name] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Processor Brand */}
      <div className="pt-6 border-t border-[#E5E7EB]">
        <span className="block text-xs font-semibold text-[#111315] mb-2.5">
          Processor Family
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {CPU_BRANDS.map((cpu) => {
            const active = filters.cpuBrands.includes(cpu);
            return (
              <button
                key={cpu}
                type="button"
                onClick={() => toggleCpuBrand(cpu)}
                aria-pressed={active}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors text-left cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {cpu}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Minimum RAM */}
      <div className="pt-6 border-t border-[#E5E7EB]">
        <span className="block text-xs font-semibold text-[#111315] mb-2.5">
          Minimum RAM
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => onUpdateFilters({ ...filters, minRamGB: null })}
            className={`px-2 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
              filters.minRamGB === null
                ? 'bg-[#111315] text-white border-[#111315]'
                : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
            }`}
          >
            Any
          </button>
          {RAM_OPTIONS.map((ram) => (
            <button
              key={ram}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  ...filters,
                  minRamGB: filters.minRamGB === ram ? null : ram,
                })
              }
              className={`px-2 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                filters.minRamGB === ram
                  ? 'bg-[#111315] text-white border-[#111315]'
                  : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
              }`}
            >
              {ram} GB+
            </button>
          ))}
        </div>
      </div>

      {/* 5. Minimum SSD Storage */}
      <div className="pt-6 border-t border-[#E5E7EB]">
        <span className="block text-xs font-semibold text-[#111315] mb-2.5">
          Minimum SSD Storage
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {STORAGE_OPTIONS.map((opt) => {
            const active = filters.minStorageGB === opt.gb;
            return (
              <button
                key={opt.gb}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    ...filters,
                    minStorageGB: active ? null : opt.gb,
                  })
                }
                className={`px-2.5 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Graphics Tier */}
      <div className="pt-6 border-t border-[#E5E7EB]">
        <span className="block text-xs font-semibold text-[#111315] mb-2.5">
          Graphics (GPU)
        </span>
        <div className="space-y-1.5">
          {GPU_CATEGORIES.map((gpu) => {
            const active = filters.gpuCategories.includes(gpu);
            return (
              <button
                key={gpu}
                type="button"
                onClick={() => toggleGpuCategory(gpu)}
                aria-pressed={active}
                className={`w-full px-3 py-1.5 text-xs font-medium rounded-md border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {gpu}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7. Display Panel & Screen Size & Refresh Rate */}
      <div className="pt-6 border-t border-[#E5E7EB] space-y-4">
        <div>
          <span className="block text-xs font-semibold text-[#111315] mb-2">
            Display Panel
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {DISPLAY_PANELS.map((panel) => {
              const active = filters.displayPanels.includes(panel);
              return (
                <button
                  key={panel}
                  type="button"
                  onClick={() => togglePanel(panel)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111315] text-white border-[#111315]'
                      : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                  }`}
                >
                  {panel}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#111315] mb-2">
            Screen Size
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'all', label: 'Any Size' },
                { id: 'compact', label: '13" – 14.4"' },
                { id: 'standard', label: '15" – 16.2"' },
                { id: 'large', label: '16.3" – 18"' },
              ] as const
            ).map((bucket) => (
              <button
                key={bucket.id}
                type="button"
                onClick={() => onUpdateFilters({ ...filters, screenSizeBucket: bucket.id })}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  filters.screenSizeBucket === bucket.id
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {bucket.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#111315] mb-2">
            Refresh Rate
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { val: null, label: 'Any' },
                { val: 120, label: '120Hz+' },
                { val: 165, label: '165Hz+' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onUpdateFilters({ ...filters, minRefreshHz: opt.val })}
                className={`px-2 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                  filters.minRefreshHz === opt.val
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Weight & Operating System */}
      <div className="pt-6 border-t border-[#E5E7EB] space-y-4">
        <div>
          <span className="block text-xs font-semibold text-[#111315] mb-2">
            Maximum Weight
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { val: null, label: 'Any' },
                { val: 1.35, label: '≤ 1.35 kg' },
                { val: 1.85, label: '≤ 1.85 kg' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onUpdateFilters({ ...filters, maxWeightKg: opt.val })}
                className={`px-2 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                  filters.maxWeightKg === opt.val
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#111315] mb-2">
            Operating System
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(['all', 'Windows 11', 'macOS'] as const).map((osVal) => (
              <button
                key={osVal}
                type="button"
                onClick={() =>
                  onUpdateFilters({ ...filters, os: osVal as 'all' | OperatingSystem })
                }
                className={`px-2 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  filters.os === osVal
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                {osVal === 'all' ? 'All' : osVal}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <div className="pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={onResetFilters}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#111315] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <section id="catalog" className="py-16 lg:py-20 bg-[#F8F9FA] border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Catalog Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E7EB]">
          <div>
            <p className="text-xs font-medium text-[#525866]">
              02. Complete India Laptop Index
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#111315]">
              Latest models available in India, priced in INR.
            </h2>
          </div>

          {/* Search + Sort bar */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filters.search}
                onChange={(e) => onUpdateFilters({ ...filters, search: e.target.value })}
                placeholder="Search model, CPU, RTX, M4..."
                aria-label="Search laptops in India"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <label className="sr-only" htmlFor="catalog-sort">
              Sort laptops
            </label>
            <select
              id="catalog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                onUpdateFilters({ ...filters, sortBy: e.target.value as SortOption })
              }
              className="px-3 py-2 text-sm bg-white border border-[#D1D5DB] rounded-lg text-[#111315] focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
            >
              <option value="recommended">Sort: Latest &amp; Balanced</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="weight-asc">Weight: Lightest First</option>
              <option value="battery-desc">Battery: Longest First</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#111315] bg-white border border-[#D1D5DB] rounded-lg whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
          </div>
        </div>

        {/* Active Filter Context Bar */}
        <div className="py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#525866]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono tabular-nums font-medium text-[#111315]">
              Showing {filteredLaptops.length} of {allLaptops.length} models
            </span>
            {filters.purposeFilter && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Purpose: <strong className="text-[#111315]">{PURPOSE_BLUEPRINTS[filters.purposeFilter].shortTitle}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateFilters({ ...filters, purposeFilter: null })}
                  className="text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  (remove)
                </button>
              </>
            )}
            {(filters.priceMin > PRICE_MIN_LIMIT || filters.priceMax < PRICE_MAX_LIMIT) && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatINR(filters.priceMin)} – {formatINR(filters.priceMax)}
                </span>
              </>
            )}
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear all filters
            </button>
          )}
        </div>

        {/* Desktop 2-Column Sidebar + 3-Column Product Grid */}
        <div className="mt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside
            aria-label="Specification Filters"
            className="hidden lg:block lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-5"
          >
            {renderFilterSidebarContent()}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredLaptops.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredLaptops.map((laptop) => (
                  <LaptopCard
                    key={laptop.id}
                    laptop={laptop}
                    isCompared={compareIds.includes(laptop.id)}
                    compareLimitReached={compareIds.length >= 3}
                    onInspect={onInspectLaptop}
                    onToggleCompare={onToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center">
                <h3 className="text-lg font-semibold text-[#111315]">
                  No India models match this exact filter combination
                </h3>
                <p className="mt-2 text-sm text-[#525866] max-w-md mx-auto leading-relaxed">
                  Try widening your INR price block, loosening the weight cap, or clearing one of the
                  specification filters to explore nearby models.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFilters({
                        ...filters,
                        priceMin: PRICE_MIN_LIMIT,
                        priceMax: PRICE_MAX_LIMIT,
                      })
                    }
                    className="px-4 py-2 text-sm font-medium text-[#111315] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                  >
                    Widen Price Block
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateFilters(DEFAULT_FILTERS)}
                    className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
                  >
                    Show All {allLaptops.length} Models
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Specification Filters"
        >
          <div
            className="fixed inset-0 bg-[#111315]/40 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-full max-w-sm bg-white h-full overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E5E7EB]">
              <h3 className="text-base font-semibold text-[#111315]">
                Filter Specifications
              </h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 text-[#525866] hover:text-[#111315] rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterSidebarContent()}
            <div className="sticky bottom-0 pt-4 mt-6 bg-white border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
              >
                View {filteredLaptops.length} Matching Models
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
