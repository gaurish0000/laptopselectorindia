import React, { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  FilterState,
  Laptop,
  OsPreference,
  PortabilityPreference,
  PurposeId,
} from '../types/laptop';
import { PURPOSE_BLUEPRINTS, PURPOSE_LIST, refineBlueprintSpecs } from '../data/purposes';
import {
  DEFAULT_FILTERS,
  filterAndSortLaptops,
  formatINR,
  formatStorage,
  PRICE_MAX_LIMIT,
  PRICE_MIN_LIMIT,
  PRICE_STEP,
} from '../utils/format';

interface SpecAdvisorProps {
  allLaptops: Laptop[];
  onApplyToCatalog: (partialFilters: Partial<FilterState>) => void;
  onInspectLaptop: (laptop: Laptop) => void;
}

export const SpecAdvisor: React.FC<SpecAdvisorProps> = ({
  allLaptops,
  onApplyToCatalog,
  onInspectLaptop,
}) => {
  const [selectedPurpose, setSelectedPurpose] = useState<PurposeId>('software-dev');
  const [portability, setPortability] = useState<PortabilityPreference>('any');
  const [osPref, setOsPref] = useState<OsPreference>('any');
  const [targetBudget, setTargetBudget] = useState<number>(115000);
  const [appliedNotice, setAppliedNotice] = useState(false);

  const blueprint = PURPOSE_BLUEPRINTS[selectedPurpose];

  const handlePurposeChange = (id: PurposeId) => {
    setSelectedPurpose(id);
    const next = PURPOSE_BLUEPRINTS[id];
    const midpoint = Math.round((next.typicalBudgetINR[0] + next.typicalBudgetINR[1]) / 2 / 5000) * 5000;
    setTargetBudget(midpoint);
    setAppliedNotice(false);
  };

  const refined = useMemo(
    () => refineBlueprintSpecs(blueprint, portability, osPref, targetBudget),
    [blueprint, portability, osPref, targetBudget]
  );

  // Compute top 3 India-available laptops matching this exact refined blueprint
  const matchingPreview = useMemo(() => {
    const strictFilters: FilterState = {
      ...DEFAULT_FILTERS,
      ...refined.computedFilter,
    };
    let matches = filterAndSortLaptops(allLaptops, strictFilters);

    // If strict budget window returns fewer than 3 models, gently broaden to purpose + OS
    if (matches.length < 3) {
      const relaxedFilters: FilterState = {
        ...DEFAULT_FILTERS,
        purposeFilter: selectedPurpose,
        os: osPref === 'any' ? 'all' : osPref,
      };
      matches = filterAndSortLaptops(allLaptops, relaxedFilters).sort(
        (a, b) => Math.abs(a.priceINR - targetBudget) - Math.abs(b.priceINR - targetBudget)
      );
    }
    return matches.slice(0, 3);
  }, [allLaptops, refined.computedFilter, selectedPurpose, osPref, targetBudget]);

  const handleApply = () => {
    onApplyToCatalog(refined.computedFilter);
    setAppliedNotice(true);
    window.setTimeout(() => setAppliedNotice(false), 2500);
  };

  return (
    <section id="spec-guide" className="py-16 lg:py-20 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#525866]">
            01. Purpose-to-Specification Advisor
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#111315]">
            Figure out the exact specifications your work actually requires.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
            Select your primary purpose and adjust your budget, portability, and operating system.
            Every component recommendation explains what to buy, the safe floor, and what to avoid in India.
          </p>
        </div>

        {/* Purpose selector grid */}
        <div
          role="tablist"
          aria-label="Primary laptop purpose"
          className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {PURPOSE_LIST.map((item) => {
            const isSelected = item.id === selectedPurpose;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handlePurposeChange(item.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isSelected
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-[#F8F9FA] text-[#111315] border-[#E5E7EB] hover:border-[#9CA3AF]'
                }`}
              >
                <div className="text-sm font-semibold leading-snug">{item.shortTitle}</div>
                <div
                  className={`mt-1.5 text-xs font-mono tabular-nums ${
                    isSelected ? 'text-[#D1D5DB]' : 'text-[#525866]'
                  }`}
                >
                  {formatINR(item.typicalBudgetINR[0])} – {formatINR(item.typicalBudgetINR[1])}
                </div>
              </button>
            );
          })}
        </div>

        {/* Refinement controls bar */}
        <div className="mt-6 p-5 sm:p-6 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Target INR Budget slider */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="advisor-budget" className="text-xs font-semibold text-[#111315]">
                Target Budget Block
              </label>
              <span className="text-sm font-mono font-medium tabular-nums text-[#1D4ED8]">
                {formatINR(targetBudget)}
              </span>
            </div>
            <input
              id="advisor-budget"
              type="range"
              min={PRICE_MIN_LIMIT}
              max={PRICE_MAX_LIMIT}
              step={PRICE_STEP}
              value={targetBudget}
              onChange={(e) => setTargetBudget(Number(e.target.value))}
              className="mt-3 w-full accent-[#1D4ED8] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] font-mono tabular-nums text-[#6B7280]">
              <span>₹25k</span>
              <span>Sweet spot: {formatINR(blueprint.typicalBudgetINR[0])}–{formatINR(blueprint.typicalBudgetINR[1])}</span>
              <span>₹4.5L</span>
            </div>
          </div>

          {/* Portability segmented control */}
          <div>
            <span className="block text-xs font-semibold text-[#111315]">
              Portability &amp; Carry Weight
            </span>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 gap-1.5 p-1 bg-white border border-[#E5E7EB] rounded-lg">
              {(
                [
                  { id: 'any', label: 'Any' },
                  { id: 'ultralight', label: '≤ 1.45 kg' },
                  { id: 'balanced', label: '≤ 1.95 kg' },
                  { id: 'desktop-replacement', label: 'Max Power' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPortability(opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    portability === opt.id
                      ? 'bg-[#111315] text-white'
                      : 'text-[#525866] hover:text-[#111315]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Operating System segmented control */}
          <div>
            <span className="block text-xs font-semibold text-[#111315]">
              Operating System
            </span>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5 p-1 bg-white border border-[#E5E7EB] rounded-lg">
              {(
                [
                  { id: 'any', label: 'Either' },
                  { id: 'Windows 11', label: 'Windows 11' },
                  { id: 'macOS', label: 'macOS' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOsPref(opt.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    osPref === opt.id
                      ? 'bg-[#111315] text-white'
                      : 'text-[#525866] hover:text-[#111315]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Blueprint + Matching Models side-by-side */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 8 cols: Detailed Component Blueprint */}
          <div className="lg:col-span-8">
            <div className="pb-6 border-b border-[#E5E7EB]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#111315]">
                  {blueprint.title}
                </h3>
                <span className="text-xs font-mono tabular-nums text-[#525866]">
                  Typical India range · {formatINR(blueprint.typicalBudgetINR[0])} –{' '}
                  {formatINR(blueprint.typicalBudgetINR[1])}
                </span>
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                {blueprint.summary}
              </p>
              {refined.advisoryNote && (
                <p className="mt-3 text-xs sm:text-sm text-[#1D4ED8] bg-[#EFF6FF] border border-[#DBEAFE] rounded-lg px-3.5 py-2.5 leading-relaxed">
                  {refined.advisoryNote}
                </p>
              )}
            </div>

            {/* 6 Component Breakdown rows */}
            <div className="divide-y divide-[#E5E7EB]">
              {refined.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <div className="text-sm font-semibold text-[#111315]">{spec.label}</div>
                  </div>
                  <div className="sm:col-span-9 space-y-1.5">
                    <div className="text-sm font-semibold text-[#111315]">
                      Recommended: <span className="font-medium text-[#1D4ED8]">{spec.recommended}</span>
                    </div>
                    <div className="text-xs text-[#525866]">
                      Safe minimum: <span className="text-[#374151] font-medium">{spec.minimum}</span>
                    </div>
                    <p className="text-sm text-[#525866] leading-relaxed pt-0.5">
                      {spec.reasoning}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Buying pitfalls specific to India */}
            <div className="mt-4 pt-6 border-t border-[#E5E7EB]">
              <h4 className="text-sm font-semibold text-[#111315]">
                What to watch out for when buying in India
              </h4>
              <ul className="mt-3 space-y-2.5">
                {blueprint.watchOutFor.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#525866] leading-relaxed"
                  >
                    <span className="font-mono text-xs text-[#9CA3AF] mt-0.5 shrink-0 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 4 cols: Matching India Models + Apply CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="text-sm font-semibold text-[#111315]">
                Closest India Matches
              </h4>
              <span className="text-xs text-[#525866]">Near {formatINR(targetBudget)}</span>
            </div>
            <p className="mt-1 text-xs text-[#525866]">
              Models currently available in India that align with this blueprint.
            </p>

            <div className="mt-5 divide-y divide-[#E5E7EB]">
              {matchingPreview.map((laptop) => (
                <button
                  key={laptop.id}
                  type="button"
                  onClick={() => onInspectLaptop(laptop)}
                  className="w-full py-4 first:pt-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] rounded"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs text-[#525866]">
                      {laptop.brand} · {laptop.weightKg} kg
                    </span>
                    <span className="text-sm font-mono font-medium tabular-nums text-[#111315]">
                      {formatINR(laptop.priceINR)}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#111315] group-hover:text-[#1D4ED8] transition-colors">
                    {laptop.name}
                  </div>
                  <div className="mt-1 text-xs text-[#525866] font-mono tabular-nums truncate">
                    {laptop.processor} · {laptop.ramGB} GB · {formatStorage(laptop.storageGB)}
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {appliedNotice ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Applied to India Catalog
                </>
              ) : (
                <>
                  Apply Specs to Full Catalog
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
