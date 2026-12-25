import { currency, number } from "@/lib/format";
import type { MonthlySales } from "@/types/sales";

export function MonthlyBreakdown({ data }: { data: MonthlySales[] }) {
  const sorted = [...data].sort((a, b) => b.sales - a.sales).slice(0, 5);
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-ink">Top performing months</h2>
          <p className="mt-1 text-xs text-muted">Highest sales months in the selected year</p>
        </div>
        <span className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-500">Top 5</span>
      </div>
      <div className="mt-5 space-y-4">
        {sorted.map((item, index) => {
          const max = sorted[0]?.sales ?? 1;
          return (
            <div key={item.month}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">{index + 1}. {item.month}</span>
                <span className="font-semibold text-ink">{currency(item.sales)}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-forest" style={{ width: `${(item.sales / max) * 100}%`, opacity: 1 - index * 0.12 }} />
              </div>
              <p className="mt-1 text-right text-[11px] text-muted">{number(item.orders)} orders</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
