import React from 'react';

interface HeaderProps {
  compareCount: number;
  onOpenCompare: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  compareCount,
  onOpenCompare,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="text-xl font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded"
        >
          Vela
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866]"
        >
          <a
            href="#spec-guide"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('spec-guide');
            }}
            className="hover:text-[#111315] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315]"
          >
            Spec Guide
          </a>
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('catalog');
            }}
            className="hover:text-[#111315] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315]"
          >
            India Catalog
          </a>
          <a
            href="#brands"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('brands');
            }}
            className="hover:text-[#111315] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315]"
          >
            Brands
          </a>
          <button
            type="button"
            onClick={onOpenCompare}
            className="hover:text-[#111315] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111315] cursor-pointer"
          >
            {compareCount > 0 ? `Compare (${compareCount})` : 'Compare'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('spec-guide')}
            className="px-4 py-2 text-sm font-medium text-white bg-[#111315] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Find My Specs
          </button>
        </div>
      </div>
    </header>
  );
};
