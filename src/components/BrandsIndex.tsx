import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandName, Laptop } from '../types/laptop';
import { INDIA_BRANDS } from '../data/laptops';
import { formatINR } from '../utils/format';

interface BrandsIndexProps {
  allLaptops: Laptop[];
  onSelectBrand: (brand: BrandName) => void;
}

export const BrandsIndex: React.FC<BrandsIndexProps> = ({
  allLaptops,
  onSelectBrand,
}) => {
  const brandStats = useMemo(() => {
    const stats: Record<string, { count: number; minPrice: number }> = {};
    for (const laptop of allLaptops) {
      const current = stats[laptop.brand];
      if (!current) {
        stats[laptop.brand] = { count: 1, minPrice: laptop.priceINR };
      } else {
        current.count += 1;
        current.minPrice = Math.min(current.minPrice, laptop.priceINR);
      }
    }
    return stats;
  }, [allLaptops]);

  return (
    <section id="brands" className="py-16 lg:py-20 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#525866]">
            03. Brand Directory
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#111315]">
            All {INDIA_BRANDS.length} global laptop brands officially sold in India.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
            Every model in this index carries official India retail distribution and warranty. Select
            any brand below to filter the catalog directly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-[#E5E7EB]">
          {INDIA_BRANDS.map((brand) => {
            const stat = brandStats[brand.name];
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => onSelectBrand(brand.name)}
                className="group py-5 border-b border-[#E5E7EB] text-left flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] rounded"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-semibold text-[#111315] group-hover:text-[#1D4ED8] transition-colors">
                        {brand.name}
                      </span>
                      <span className="text-xs text-[#6B7280]">{brand.origin}</span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#1D4ED8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-[#374151] font-medium">
                    {brand.flagshipLines}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">
                    {brand.indiaPresence}
                  </p>
                </div>

                {stat && (
                  <div className="mt-3 flex items-center gap-2 text-xs font-mono tabular-nums text-[#525866]">
                    <span>From {formatINR(stat.minPrice)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {stat.count} {stat.count === 1 ? 'model' : 'models'}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
