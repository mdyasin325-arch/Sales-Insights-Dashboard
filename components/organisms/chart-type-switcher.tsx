import { BarChart3, ChartPie, TrendingUp } from "lucide-react";
import { Button } from "@/components/atoms/button";
import type { ChartType } from "@/types/sales";

const chartTypes: { value: ChartType; label: string; icon: typeof BarChart3 }[] = [
  { value: "bar", label: "Bar", icon: BarChart3 },
  { value: "line", label: "Line", icon: TrendingUp },
  { value: "pie", label: "Pie", icon: ChartPie },
];

export function ChartTypeSwitcher({ value, onChange }: { value: ChartType; onChange: (value: ChartType) => void }) {
  return (
    <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1" aria-label="Chart type">
      {chartTypes.map(({ value: type, label, icon: Icon }) => (
        <Button
          key={type}
          type="button"
          active={value === type}
          onClick={() => onChange(type)}
          className="px-2.5 py-2 text-xs"
          aria-pressed={value === type}
        >
          <Icon size={14} />
          <span className="hidden sm:inline">{label}</span>
        </Button>
      ))}
    </div>
  );
}
