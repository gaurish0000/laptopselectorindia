import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#F8F9FA] text-[#525866] py-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="text-base font-bold tracking-tight text-[#111315]">Vela</div>
          <p className="mt-1 text-xs text-[#6B7280] max-w-md leading-relaxed">
            India Laptop Specification Guide &amp; Catalog. Indicative street and official launch prices
            are shown in Indian Rupees (INR, incl. GST) and may vary by bank offers and configuration.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <button
            type="button"
            onClick={() => onNavigate('spec-guide')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Spec Guide
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            India Catalog
          </button>
          <button
            type="button"
            onClick={() => onNavigate('brands')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            All Brands
          </button>
          <span className="text-[#9CA3AF]">© {new Date().getFullYear()} Vela India Index</span>
        </div>
      </div>
    </footer>
  );
};
