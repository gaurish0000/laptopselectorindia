import React, { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { Laptop } from '../types/laptop';
import { formatINR, formatStorage } from '../utils/format';

interface CompareDrawerProps {
  open: boolean;
  laptops: Laptop[];
  onClose: () => void;
  onRemove: (laptopId: string) => void;
  onClearAll: () => void;
}

export const CompareDrawer: React.FC<CompareDrawerProps> = ({
  open,
  laptops,
  onClose,
  onRemove,
  onClearAll,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const rows: { label: string; render: (l: Laptop) => string }[] = [
    { label: 'India Price (INR)', render: (l) => formatINR(l.priceINR) },
    { label: 'Brand & Year', render: (l) => `${l.brand} (${l.releaseYear})` },
    { label: 'Processor', render: (l) => l.processor },
    { label: 'RAM', render: (l) => `${l.ramGB} GB ${l.ramType}` },
    { label: 'Storage', render: (l) => `${formatStorage(l.storageGB)} ${l.storageType}` },
    {
      label: 'Graphics',
      render: (l) => (l.vramGB ? `${l.gpu} (${l.vramGB} GB VRAM)` : l.gpu),
    },
    {
      label: 'Display',
      render: (l) => `${l.displaySize}" ${l.displayPanel} · ${l.displayResolution}`,
    },
    {
      label: 'Refresh & Brightness',
      render: (l) => `${l.refreshRateHz}Hz · ${l.brightnessNits} nits`,
    },
    { label: 'Color Gamut', render: (l) => l.colorGamut },
    { label: 'Weight', render: (l) => `${l.weightKg} kg` },
    { label: 'Battery', render: (l) => `${l.batteryWh} Wh · ~${l.batteryHours} hrs` },
    { label: 'Operating System', render: (l) => l.os },
    { label: 'Ports', render: (l) => l.ports },
    { label: 'India Channels', render: (l) => l.indiaAvailability },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Side-by-side laptop comparison"
    >
      <div
        className="fixed inset-0 bg-[#111315]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[88vh] bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-[#111315]">
              Side-by-Side Comparison
            </h3>
            <p className="text-xs text-[#525866]">
              Compare up to 3 laptops available in India across hardware specs and INR value.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {laptops.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="text-xs font-medium text-[#525866] hover:text-[#111315] cursor-pointer whitespace-nowrap"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="p-2 text-[#525866] hover:text-[#111315] hover:bg-[#F3F4F6] rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {laptops.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#111315]">
                No laptops selected for comparison yet
              </p>
              <p className="mt-2 text-sm text-[#525866]">
                Click “Compare” on any laptop card in the India catalog to evaluate up to 3 models side-by-side.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
              >
                Browse India Catalog
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#E5E7EB]">
                    <th className="py-3 pr-4 text-xs font-semibold text-[#6B7280] w-44 align-top">
                      Specification
                    </th>
                    {laptops.map((laptop) => (
                      <th key={laptop.id} className="py-3 px-4 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-medium text-[#525866]">
                              {laptop.brand}
                            </div>
                            <div className="text-sm font-semibold text-[#111315] mt-0.5">
                              {laptop.name}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(laptop.id)}
                            aria-label={`Remove ${laptop.name} from comparison`}
                            className="p-1 text-[#9CA3AF] hover:text-[#111315] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {rows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F8F9FA]/80">
                      <td className="py-3 pr-4 text-xs font-medium text-[#6B7280] align-top">
                        {row.label}
                      </td>
                      {laptops.map((laptop) => (
                        <td
                          key={laptop.id}
                          className={`py-3 px-4 text-xs align-top leading-relaxed ${
                            row.label === 'India Price (INR)'
                              ? 'font-mono font-semibold text-sm text-[#1D4ED8] tabular-nums'
                              : 'font-mono tabular-nums text-[#111315]'
                          }`}
                        >
                          {row.render(laptop)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
