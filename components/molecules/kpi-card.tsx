import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { currency, number } from "@/lib/format";

type KpiCardProps = {
  label: string;
  value: number;
  format: "currency" | "number";
  icon: LucideIcon;
  iconTone: string;
  change?: number | null;
  helper: string;
};

export function KpiCard({ label, value, format, icon: Icon, iconTone, change, helper }: KpiCardProps) {
  const formattedValue = format === "currency" ? currency(value, true) : number(value);

  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-[1.8rem]">{formattedValue}</p>
        </div>
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconTone}`}>
          <Icon size={19} strokeWidth={2.1} />
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        {change === null ? (
          <span className="rounded-full bg-slate-100 px-2 py-1 font-semibold text-slate-500">Baseline</span>
        ) : change !== undefined ? (
          <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 font-semibold ${change >= 0 ? "bg-mint text-forest" : "bg-rose-50 text-rose-600"}`}>
            {change >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {Math.abs(change).toFixed(1)}%
          </span>
        ) : null}
        <span className="text-muted">{helper}</span>
      </div>
    </article>
  );
}
