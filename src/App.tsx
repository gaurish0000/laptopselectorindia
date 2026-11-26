import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrandName, FilterState, Laptop } from './types/laptop';
import { INDIA_BRANDS, INDIA_LAPTOPS } from './data/laptops';
import {
  clampPriceRange,
  DEFAULT_FILTERS,
  filterAndSortLaptops,
  safeReadStorage,
  safeWriteStorage,
} from './utils/format';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecAdvisor } from './components/SpecAdvisor';
import { CatalogSection } from './components/CatalogSection';
import { BrandsIndex } from './components/BrandsIndex';
import { LaptopDetailModal } from './components/LaptopDetailModal';
import { CompareDrawer } from './components/CompareDrawer';
import { Footer } from './components/Footer';

const COMPARE_STORAGE_KEY = 'vela_india_compare_v1';

function loadValidCompareIds(): string[] {
  const saved = safeReadStorage<unknown>(COMPARE_STORAGE_KEY, []);
  if (!Array.isArray(saved)) return [];
  const validIds = new Set(INDIA_LAPTOPS.map((l) => l.id));
  return saved
    .filter((item): item is string => typeof item === 'string' && validIds.has(item))
    .slice(0, 3);
}

function VelaWorkspace() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [compareIds, setCompareIds] = useState<string[]>(() => loadValidCompareIds());
  const [inspectedLaptop, setInspectedLaptop] = useState<Laptop | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    safeWriteStorage(COMPARE_STORAGE_KEY, compareIds);
  }, [compareIds]);

  const filteredLaptops = useMemo(
    () => filterAndSortLaptops(INDIA_LAPTOPS, filters),
    [filters]
  );

  const comparedLaptops = useMemo(
    () =>
      compareIds
        .map((id) => INDIA_LAPTOPS.find((l) => l.id === id))
        .filter((item): item is Laptop => Boolean(item)),
    [compareIds]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleUpdateFilters = useCallback((next: FilterState) => {
    const [safeMin, safeMax] = clampPriceRange(next.priceMin, next.priceMax);
    setFilters({ ...next, priceMin: safeMin, priceMax: safeMax });
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const handleApplyBlueprintToCatalog = useCallback(
    (partial: Partial<FilterState>) => {
      const merged: FilterState = {
        ...DEFAULT_FILTERS,
        ...partial,
      };
      const [safeMin, safeMax] = clampPriceRange(merged.priceMin, merged.priceMax);
      setFilters({ ...merged, priceMin: safeMin, priceMax: safeMax });
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleSelectBrandFromDirectory = useCallback(
    (brand: BrandName) => {
      setFilters({
        ...DEFAULT_FILTERS,
        brands: [brand],
      });
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleToggleCompare = useCallback((laptopId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(laptopId)) {
        return prev.filter((id) => id !== laptopId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, laptopId];
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111315] flex flex-col">
      <Header
        compareCount={comparedLaptops.length}
        onOpenCompare={() => setCompareOpen(true)}
        onNavigate={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          totalModels={INDIA_LAPTOPS.length}
          totalBrands={INDIA_BRANDS.length}
          onStartGuide={() => scrollToSection('spec-guide')}
          onBrowseCatalog={() => scrollToSection('catalog')}
        />

        <SpecAdvisor
          allLaptops={INDIA_LAPTOPS}
          onApplyToCatalog={handleApplyBlueprintToCatalog}
          onInspectLaptop={setInspectedLaptop}
        />

        <CatalogSection
          allLaptops={INDIA_LAPTOPS}
          filteredLaptops={filteredLaptops}
          filters={filters}
          compareIds={compareIds}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
          onInspectLaptop={setInspectedLaptop}
          onToggleCompare={handleToggleCompare}
        />

        <BrandsIndex
          allLaptops={INDIA_LAPTOPS}
          onSelectBrand={handleSelectBrandFromDirectory}
        />
      </main>

      <Footer onNavigate={scrollToSection} />

      {/* Quiet floating compare bar (appears only when user selects 1+ laptops) */}
      {comparedLaptops.length > 0 && !compareOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-xl bg-[#111315] text-white rounded-xl shadow-lg border border-white/10 px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#D1D5DB] truncate">
              {comparedLaptops.map((l) => l.brand + ' ' + l.series).join(' · ')}
            </div>
            <div className="text-[11px] text-[#9CA3AF] font-mono tabular-nums">
              {comparedLaptops.length} of 3 selected for comparison
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-2.5 py-1.5 text-xs text-[#D1D5DB] hover:text-white transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="px-4 py-1.5 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      <LaptopDetailModal
        laptop={inspectedLaptop}
        isCompared={inspectedLaptop ? compareIds.includes(inspectedLaptop.id) : false}
        compareLimitReached={compareIds.length >= 3}
        onClose={() => setInspectedLaptop(null)}
        onToggleCompare={handleToggleCompare}
      />

      <CompareDrawer
        open={compareOpen}
        laptops={comparedLaptops}
        onClose={() => setCompareOpen(false)}
        onRemove={handleToggleCompare}
        onClearAll={() => setCompareIds([])}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <VelaWorkspace />
    </ErrorBoundary>
  );
}
