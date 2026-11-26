import React, { useState } from 'react';
import { Check, Laptop as LaptopIcon, Plus } from 'lucide-react';
import { Laptop } from '../types/laptop';
import { LAPTOP_CATEGORY_IMAGES } from '../data/assets';
import { formatINR, formatStorage } from '../utils/format';

interface LaptopCardProps {
  laptop: Laptop;
  isCompared: boolean;
  compareLimitReached: boolean;
  onInspect: (laptop: Laptop) => void;
  onToggleCompare: (laptopId: string) => void;
}

export const LaptopCard: React.FC<LaptopCardProps> = ({
  laptop,
  isCompared,
  compareLimitReached,
  onInspect,
  onToggleCompare,
}) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = LAPTOP_CATEGORY_IMAGES[laptop.imageCategory];

  return (
    <article className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-[0_8px_24px_rgba(17,19,21,0.06)]">
      {/* 4:3 Uniform Studio Product Photography */}
      <button
        type="button"
        onClick={() => onInspect(laptop)}
        className="relative aspect-[4/3] w-full bg-[#F2F3F5] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
        aria-label={`View full specifications for ${laptop.name}`}
      >
        {!imgError ? (
          <img
            src={imageSrc}
            alt={`${laptop.brand} ${laptop.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#6B7280]">
            <LaptopIcon className="w-10 h-10 stroke-[1.25] mb-2" />
            <span className="text-xs font-medium">{laptop.brand} {laptop.series}</span>
          </div>
        )}
      </button>

      {/* Card Body — Identical field order across every card, zero pills */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean unboxed metadata row */}
          <div className="flex items-center gap-1.5 text-xs text-[#525866] font-medium">
            <span>{laptop.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{laptop.releaseYear}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{laptop.weightKg} kg</span>
          </div>

          {/* Product title */}
          <h3 className="mt-1.5 text-base font-semibold text-[#111315] leading-snug">
            <button
              type="button"
              onClick={() => onInspect(laptop)}
              className="text-left hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              {laptop.name}
            </button>
          </h3>

          {/* Structured key specifications */}
          <dl className="mt-3.5 space-y-1.5 text-xs text-[#525866] border-t border-[#F3F4F6] pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[#6B7280] shrink-0">CPU</dt>
              <dd className="text-[#111315] font-medium text-right truncate">{laptop.processor}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[#6B7280] shrink-0">Memory</dt>
              <dd className="text-[#111315] font-mono tabular-nums text-right truncate">
                {laptop.ramGB} GB · {formatStorage(laptop.storageGB)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[#6B7280] shrink-0">Graphics</dt>
              <dd className="text-[#111315] text-right truncate">{laptop.gpu}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[#6B7280] shrink-0">Display</dt>
              <dd className="text-[#111315] font-mono tabular-nums text-right truncate">
                {laptop.displaySize}&quot; {laptop.displayPanel} · {laptop.refreshRateHz}Hz
              </dd>
            </div>
          </dl>
        </div>

        {/* Price baseline + actions */}
        <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
          <div>
            <div className="text-base font-semibold font-mono tabular-nums text-[#111315]">
              {formatINR(laptop.priceINR)}
            </div>
            <div className="text-[11px] text-[#6B7280] truncate max-w-[140px]">
              India · {laptop.os}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(laptop.id)}
              disabled={!isCompared && compareLimitReached}
              title={
                !isCompared && compareLimitReached
                  ? 'You can compare up to 3 laptops at once'
                  : isCompared
                    ? 'Remove from comparison'
                    : 'Add to comparison'
              }
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isCompared
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#111315] hover:text-[#111315]'
              }`}
            >
              {isCompared ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Compare
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onInspect(laptop)}
              className="px-3 py-1.5 text-xs font-medium text-[#111315] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Specs
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
