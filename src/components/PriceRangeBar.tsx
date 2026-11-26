import React, { useMemo } from 'react';
import { Laptop } from '../types/laptop';
import {
  clampPriceRange,
  formatCompactINR,
  formatINR,
  PRICE_MAX_LIMIT,
  PRICE_MIN_LIMIT,
  PRICE_STEP,
} from '../utils/format';

interface PriceRangeBarProps {
  priceMin: number;
  priceMax: number;
  allLaptops: Laptop[];
  onChange: (min: number, max: number) => void;
}

interface PricePreset {
  label: string;
  min: number;
  max: number;
}

const PRICE_PRESETS: PricePreset[] = [
  { label: 'Under ₹55k', min: PRICE_MIN_LIMIT, max: 55000 },
  { label: '₹55k – ₹85k', min: 55000, max: 85000 },
  { label: '₹85k – ₹1.3L', min: 85000, max: 130000 },
  { label: '₹1.3L – ₹2.1L', min: 130000, max: 210000 },
  { label: 'Above ₹2.1L', min: 210000, max: PRICE_MAX_LIMIT },
];

const BUCKET_COUNT = 24;

export const PriceRangeBar: React.FC<PriceRangeBarProps> = ({
  priceMin,
  priceMax,
  allLaptops,
  onChange,
}) => {
  const [safeMin, safeMax] = clampPriceRange(priceMin, priceMax);

  // Build histogram bars showing laptop distribution across the INR spectrum
  const histogram = useMemo(() => {
    const step = (PRICE_MAX_LIMIT - PRICE_MIN_LIMIT) / BUCKET_COUNT;
    const counts = new Array<number>(BUCKET_COUNT).fill(0);

    for (const laptop of allLaptops) {
      const rawIndex = Math.floor((laptop.priceINR - PRICE_MIN_LIMIT) / step);
      const idx = Math.max(0, Math.min(BUCKET_COUNT - 1, rawIndex));
      counts[idx] += 1;
    }

    const maxCount = Math.max(1, ...counts);
    return counts.map((count, index) => {
      const bucketStart = PRICE_MIN_LIMIT + index * step;
      const bucketEnd = bucketStart + step;
      const inRange = bucketEnd >= safeMin && bucketStart <= safeMax;
      return {
        index,
        count,
        heightPct: count === 0 ? 8 : Math.max(20, Math.round((count / maxCount) * 100)),
        inRange,
      };
    });
  }, [allLaptops, safeMin, safeMax]);

  const minPercent = ((safeMin - PRICE_MIN_LIMIT) / (PRICE_MAX_LIMIT - PRICE_MIN_LIMIT)) * 100;
  const maxPercent = ((safeMax - PRICE_MIN_LIMIT) / (PRICE_MAX_LIMIT - PRICE_MIN_LIMIT)) * 100;

  const handleMinSlider = (val: number) => {
    const nextMin = Math.min(val, safeMax - PRICE_STEP);
    onChange(nextMin, safeMax);
  };

  const handleMaxSlider = (val: number) => {
    const nextMax = Math.max(val, safeMin + PRICE_STEP);
    onChange(safeMin, nextMax);
  };

  const handleMinInput = (raw: string) => {
    const numeric = Number(raw.replace(/[^0-9]/g, ''));
    if (!Number.isFinite(numeric)) return;
    const [cMin, cMax] = clampPriceRange(numeric, safeMax);
    onChange(cMin, cMax);
  };

  const handleMaxInput = (raw: string) => {
    const numeric = Number(raw.replace(/[^0-9]/g, ''));
    if (!Number.isFinite(numeric)) return;
    const [cMin, cMax] = clampPriceRange(safeMin, numeric);
    onChange(cMin, cMax);
  };

  const isFiltered = safeMin > PRICE_MIN_LIMIT || safeMax < PRICE_MAX_LIMIT;

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-[#111315]">
          Price Block (INR)
        </span>
        {isFiltered && (
          <button
            type="button"
            onClick={() => onChange(PRICE_MIN_LIMIT, PRICE_MAX_LIMIT)}
            className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset range
          </button>
        )}
      </div>

      {/* Active selected INR readout */}
      <div className="flex items-center justify-between text-sm font-mono tabular-nums text-[#111315] bg-[#F8F9FA] border border-[#E5E7EB] rounded-lg px-3 py-2">
        <span>{formatINR(safeMin)}</span>
        <span className="text-[#9CA3AF] text-xs font-sans">to</span>
        <span>{formatINR(safeMax)}</span>
      </div>

      {/* Distribution histogram + Dual-thumb range slider */}
      <div className="pt-2 pb-1">
        <div
          className="h-10 flex items-end gap-[2px] px-1 mb-1"
          aria-hidden="true"
        >
          {histogram.map((bar) => (
            <div
              key={bar.index}
              style={{ height: `${bar.heightPct}%` }}
              className={`flex-1 rounded-t-[2px] transition-colors duration-150 ${
                bar.inRange ? 'bg-[#1D4ED8]/75' : 'bg-[#D1D5DB]/70'
              }`}
            />
          ))}
        </div>

        <div className="relative h-6 flex items-center">
          {/* Base rail */}
          <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full" />
          {/* Active range fill */}
          <div
            className="absolute h-1.5 bg-[#1D4ED8] rounded-full"
            style={{
              left: `${minPercent}%`,
              width: `${Math.max(0, maxPercent - minPercent)}%`,
            }}
          />

          <input
            type="range"
            aria-label="Minimum price in Indian Rupees"
            min={PRICE_MIN_LIMIT}
            max={PRICE_MAX_LIMIT}
            step={PRICE_STEP}
            value={safeMin}
            onChange={(e) => handleMinSlider(Number(e.target.value))}
            className="price-range-thumb absolute inset-0 w-full h-6"
            style={{ zIndex: safeMin > PRICE_MAX_LIMIT - 40000 ? 5 : 3 }}
          />
          <input
            type="range"
            aria-label="Maximum price in Indian Rupees"
            min={PRICE_MIN_LIMIT}
            max={PRICE_MAX_LIMIT}
            step={PRICE_STEP}
            value={safeMax}
            onChange={(e) => handleMaxSlider(Number(e.target.value))}
            className="price-range-thumb absolute inset-0 w-full h-6"
            style={{ zIndex: 4 }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#6B7280] mt-0.5">
          <span>{formatCompactINR(PRICE_MIN_LIMIT)}</span>
          <span>₹1.5L</span>
          <span>₹3L</span>
          <span>{formatCompactINR(PRICE_MAX_LIMIT)}</span>
        </div>
      </div>

      {/* Direct min / max INR inputs */}
      <div className="grid grid-cols-2 gap-2.5">
        <label className="block">
          <span className="block text-[11px] text-[#6B7280] mb-1">Min (₹)</span>
          <input
            type="number"
            min={PRICE_MIN_LIMIT}
            max={safeMax - PRICE_STEP}
            step={PRICE_STEP}
            value={safeMin}
            onChange={(e) => handleMinInput(e.target.value)}
            className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#111315] bg-white border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#1D4ED8]"
          />
        </label>
        <label className="block">
          <span className="block text-[11px] text-[#6B7280] mb-1">Max (₹)</span>
          <input
            type="number"
            min={safeMin + PRICE_STEP}
            max={PRICE_MAX_LIMIT}
            step={PRICE_STEP}
            value={safeMax}
            onChange={(e) => handleMaxInput(e.target.value)}
            className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#111315] bg-white border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#1D4ED8]"
          />
        </label>
      </div>

      {/* Quick Price Block presets */}
      <div className="grid grid-cols-2 gap-1.5 pt-1">
        {PRICE_PRESETS.map((preset) => {
          const active = safeMin === preset.min && safeMax === preset.max;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange(preset.min, preset.max)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border text-left transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                active
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-[#374151] border-[#E5E7EB] hover:border-[#9CA3AF]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
