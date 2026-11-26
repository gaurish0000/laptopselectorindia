import React, { useState } from 'react';
import { ArrowDownRight, Laptop as LaptopIcon } from 'lucide-react';
import { HERO_STUDIO_IMAGE } from '../data/assets';

interface HeroSectionProps {
  totalModels: number;
  totalBrands: number;
  onStartGuide: () => void;
  onBrowseCatalog: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  totalModels,
  totalBrands,
  onStartGuide,
  onBrowseCatalog,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-[#E5E7EB] bg-[#F8F9FA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium text-[#525866] tracking-wide">
                India Hardware Index · 2025–2026 Models · INR Pricing
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight leading-[1.08] text-[#111315] max-w-xl">
                Choose the right laptop specs before you compare models.
              </h1>

              <p className="mt-5 text-base text-[#525866] leading-relaxed max-w-lg">
                Start with your exact workload to get a detailed hardware blueprint—then filter the
                latest laptops officially sold in India across every brand and rupee price block.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartGuide}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Build Spec Blueprint
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onBrowseCatalog}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#111315] bg-white hover:bg-[#F2F3F5] border border-[#D1D5DB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore India Catalog
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5E7EB] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-xl font-semibold text-[#111315] font-mono tabular-nums">
                  {totalBrands}
                </div>
                <div className="mt-1 text-xs text-[#525866]">Brands in India</div>
              </div>
              <div>
                <div className="text-xl font-semibold text-[#111315] font-mono tabular-nums">
                  {totalModels}
                </div>
                <div className="mt-1 text-xs text-[#525866]">Latest Models</div>
              </div>
              <div>
                <div className="text-xl font-semibold text-[#111315] font-mono tabular-nums">
                  ₹29k – ₹4.3L
                </div>
                <div className="mt-1 text-xs text-[#525866]">Verified INR Range</div>
              </div>
            </div>
          </div>

          {/* Right studio photograph */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden bg-[#ECEEF1] border border-[#E5E7EB]">
              {!imgError ? (
                <img
                  src={HERO_STUDIO_IMAGE}
                  alt="Minimalist anodized aluminum laptop on a pale stone studio plinth"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[#525866] p-8">
                  <LaptopIcon className="w-12 h-12 stroke-[1.25] mb-3 text-[#6B7280]" />
                  <span className="text-sm font-medium">India Laptop Hardware Index</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
