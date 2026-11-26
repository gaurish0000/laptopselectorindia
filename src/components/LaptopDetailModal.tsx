import React, { useEffect, useState } from 'react';
import { Check, Laptop as LaptopIcon, Plus, X } from 'lucide-react';
import { Laptop } from '../types/laptop';
import { LAPTOP_CATEGORY_IMAGES } from '../data/assets';
import { PURPOSE_BLUEPRINTS } from '../data/purposes';
import { formatINR, formatStorage } from '../utils/format';

interface LaptopDetailModalProps {
  laptop: Laptop | null;
  isCompared: boolean;
  compareLimitReached: boolean;
  onClose: () => void;
  onToggleCompare: (laptopId: string) => void;
}

export const LaptopDetailModal: React.FC<LaptopDetailModalProps> = ({
  laptop,
  isCompared,
  compareLimitReached,
  onClose,
  onToggleCompare,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [laptop?.id]);

  useEffect(() => {
    if (!laptop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [laptop, onClose]);

  if (!laptop) return null;

  const imageSrc = LAPTOP_CATEGORY_IMAGES[laptop.imageCategory];

  const specRows = [
    { label: 'Processor', value: `${laptop.processor} (${laptop.cpuTier})` },
    { label: 'Memory (RAM)', value: `${laptop.ramGB} GB ${laptop.ramType}` },
    { label: 'Storage', value: `${formatStorage(laptop.storageGB)} ${laptop.storageType}` },
    {
      label: 'Graphics',
      value: laptop.vramGB ? `${laptop.gpu} · ${laptop.vramGB} GB VRAM` : laptop.gpu,
    },
    {
      label: 'Display',
      value: `${laptop.displaySize}" ${laptop.displayPanel} · ${laptop.displayResolution} · ${laptop.refreshRateHz}Hz`,
    },
    {
      label: 'Color & Brightness',
      value: `${laptop.colorGamut} · ${laptop.brightnessNits} nits`,
    },
    {
      label: 'Weight & Battery',
      value: `${laptop.weightKg} kg · ${laptop.batteryWh} Wh (up to ${laptop.batteryHours} hrs)`,
    },
    { label: 'Operating System', value: laptop.os },
    { label: 'Ports', value: laptop.ports },
    { label: 'Wireless', value: laptop.wifi },
    { label: 'India Availability', value: laptop.indiaAvailability },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="laptop-detail-title"
    >
      <div
        className="fixed inset-0 bg-[#111315]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-y-auto">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-[#525866]">
              {laptop.brand} · {laptop.series} · {laptop.releaseYear} India Model
            </div>
            <h3
              id="laptop-detail-title"
              className="text-lg font-semibold text-[#111315] truncate"
            >
              {laptop.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="p-2 text-[#525866] hover:text-[#111315] hover:bg-[#F3F4F6] rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Top contiguous hardware summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#F2F3F5] border border-[#E5E7EB]">
              {!imgError ? (
                <img
                  src={imageSrc}
                  alt={laptop.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[#6B7280]">
                  <LaptopIcon className="w-10 h-10 stroke-[1.25] mb-2" />
                  <span className="text-xs">{laptop.name}</span>
                </div>
              )}
            </div>

            <div className="md:col-span-7 flex flex-col justify-between h-full">
              <div>
                <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-[#111315]">
                  {formatINR(laptop.priceINR)}
                </div>
                <p className="mt-1 text-xs text-[#525866]">
                  Indicative India street / official launch price (incl. GST) · {laptop.indiaAvailability}
                </p>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                  <div className="text-xs font-semibold text-[#111315]">Best Suited For</div>
                  <div className="mt-1 text-sm text-[#525866]">
                    {laptop.bestFor
                      .map((id) => PURPOSE_BLUEPRINTS[id]?.shortTitle)
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleCompare(laptop.id)}
                  disabled={!isCompared && compareLimitReached}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    isCompared
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#111315] text-white hover:bg-[#1D4ED8]'
                  }`}
                >
                  {isCompared ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Added to Comparison
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      Compare Side-by-Side
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#374151] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                >
                  Back to Catalog
                </button>
              </div>
            </div>
          </div>

          {/* Strengths & Considerations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E5E7EB]">
            <div>
              <h4 className="text-sm font-semibold text-[#111315]">Key Strengths</h4>
              <ul className="mt-3 space-y-2">
                {laptop.highlights.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#374151] leading-relaxed flex gap-2.5">
                    <span className="font-mono text-xs text-[#1D4ED8] mt-0.5 shrink-0">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111315]">Trade-offs to Consider</h4>
              <ul className="mt-3 space-y-2">
                {laptop.considerations.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#525866] leading-relaxed flex gap-2.5">
                    <span className="font-mono text-xs text-[#9CA3AF] mt-0.5 shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Complete Technical Specification Sheet */}
          <div className="pt-6 border-t border-[#E5E7EB]">
            <h4 className="text-sm font-semibold text-[#111315] mb-3">
              Full Technical Specifications
            </h4>
            <dl className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="sm:col-span-4 text-[#6B7280] font-medium">{row.label}</dt>
                  <dd className="sm:col-span-8 text-[#111315] font-mono tabular-nums text-[13px]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};
