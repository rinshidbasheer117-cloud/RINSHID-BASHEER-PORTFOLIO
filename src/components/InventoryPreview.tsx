import { useState } from 'react';

type BikeStatus = 'all' | 'service' | 'inspection' | 'listing' | 'available' | 'sold';

interface BikeRow {
  sku: string;
  model: string;
  purchaseDate: string;
  serviceDate: string;
  inspectionDate: string;
  listingDate: string;
  procurementAed: number;
  refurbAed: number;
  status: Exclude<BikeStatus, 'all'>;
}

const SAMPLE_FLEET: BikeRow[] = [
  {
    sku: 'RB-104',
    model: 'Factor O2 VAM Carbon',
    purchaseDate: '2026-01-08',
    serviceDate: '2026-01-12',
    inspectionDate: '2026-01-15',
    listingDate: '2026-01-18',
    procurementAed: 9200,
    refurbAed: 680,
    status: 'listing',
  },
  {
    sku: 'RB-109',
    model: 'Specialized Allez Sprint',
    purchaseDate: '2026-01-19',
    serviceDate: '2026-01-23',
    inspectionDate: '2026-01-26',
    listingDate: '2026-01-29',
    procurementAed: 4800,
    refurbAed: 420,
    status: 'available',
  },
  {
    sku: 'RB-112',
    model: 'Canyon Ultimate CF SL',
    purchaseDate: '2026-02-02',
    serviceDate: '2026-02-06',
    inspectionDate: '2026-02-09',
    listingDate: '2026-02-12',
    procurementAed: 6400,
    refurbAed: 510,
    status: 'inspection',
  },
  {
    sku: 'RB-116',
    model: 'Giant Propel Advanced',
    purchaseDate: '2026-02-11',
    serviceDate: '2026-02-15',
    inspectionDate: '2026-02-18',
    listingDate: '2026-02-20',
    procurementAed: 5600,
    refurbAed: 390,
    status: 'listing',
  },
];

const STATUS_TABS: BikeStatus[] = ['all', 'listing', 'available', 'inspection', 'service'];

export function InventoryPreview() {
  const [filter, setFilter] = useState<BikeStatus>('all');

  const rows =
    filter === 'all' ? SAMPLE_FLEET : SAMPLE_FLEET.filter((r) => r.status === filter);

  const stageStyle = (status: Exclude<BikeStatus, 'all'>) => {
    switch (status) {
      case 'available':
        return { dot: 'bg-emerald-400', text: 'text-emerald-300' };
      case 'listing':
        return { dot: 'bg-[#FF6B3D]', text: 'text-[#FFB39A]' };
      case 'inspection':
        return { dot: 'bg-amber-400', text: 'text-amber-200' };
      case 'service':
        return { dot: 'bg-sky-400', text: 'text-sky-200' };
      default:
        return { dot: 'bg-zinc-400', text: 'text-zinc-300' };
    }
  };

  return (
    <div className="rounded-xl overflow-hidden bg-[#0E0E10] border border-white/[0.08]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-white/[0.03] border-b border-white/[0.08]">
        <span className="text-xs font-medium text-[#D5D5D0]">
          Chronological Workflow Preview · Asking Price = Procurement × 1.5
        </span>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0A0A0C] rounded-lg border border-white/[0.08]">
          {STATUS_TABS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize transition-colors whitespace-nowrap shrink-0 ${
                filter === status
                  ? 'bg-[#FF350D] text-[#111111] font-semibold'
                  : 'text-[#9A9A95] hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/[0.08] text-[#8A8A85]">
              <th className="py-3 px-4 font-medium">Model</th>
              <th className="py-3 px-3 font-medium">Purchase → Listing</th>
              <th className="py-3 px-3 font-medium text-right">Procurement</th>
              <th className="py-3 px-3 font-medium text-right">Refurb</th>
              <th className="py-3 px-3 font-medium text-right">Asking (+50%)</th>
              <th className="py-3 px-4 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#8C8C87]">
                  No units currently in {filter} stage.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const asking = Math.round(row.procurementAed * 1.5);
                const badge = stageStyle(row.status);
                return (
                  <tr key={row.sku} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#F5F5F3]">{row.model}</div>
                      <div className="font-mono text-[11px] text-[#7E7E79]">{row.sku}</div>
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-[#A8A8A3] tabular-nums whitespace-nowrap">
                      {row.purchaseDate} → {row.serviceDate} → {row.inspectionDate} → {row.listingDate}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-[#C8C8C2] tabular-nums whitespace-nowrap">
                      AED {row.procurementAed.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-[#8A8A85] tabular-nums whitespace-nowrap">
                      AED {row.refurbAed.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-[#F5F5F3] tabular-nums whitespace-nowrap">
                      AED {asking.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right capitalize whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 font-medium ${badge.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} aria-hidden="true" />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
