"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  CategorySales,
  ChartType,
  MonthlySales,
} from "@/types/sales";

type Props = {
  chartType: ChartType;
  monthlySales: MonthlySales[];
  categorySales: CategorySales[];
};

const colors = ["#16794b", "#8ac9a5", "#ccebd9"];

export function SalesChart({ chartType, monthlySales, categorySales }: Props) {
  if (chartType === "pie") {
    return (
      <div className="flex h-[300px] flex-col items-center justify-center gap-5 sm:flex-row">
        <div className="h-[250px] w-full max-w-[310px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categorySales}
                dataKey="sales"
                nameKey="category"
                innerRadius={66}
                outerRadius={102}
                paddingAngle={4}
                stroke="none"
              >
                {categorySales.map((entry, index) => (
                  <Cell key={entry.category} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-full max-w-[230px] space-y-4">
          {categorySales.map((item, index) => (
            <div key={item.category} className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="truncate text-sm text-slate-600">{item.category}</span>
              </div>
              <span className="text-sm font-semibold text-ink">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  notation: "compact",
                  maximumFractionDigits: 1,
                }).format(item.sales)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-[310px] w-full pt-2">
      <ResponsiveContainer width="100%" height="100%">
        {chartType === "bar" ? (
          <BarChart data={monthlySales} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#edf1ed" strokeDasharray="4 4" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#97a29d", fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#97a29d", fontSize: 11 }} tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`} />
            <Tooltip />
            <Bar dataKey="sales" name="Sales" fill="#19794d" radius={[6, 6, 0, 0]} maxBarSize={34} />
          </BarChart>
        ) : (
          <LineChart data={monthlySales} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#edf1ed" strokeDasharray="4 4" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#97a29d", fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#97a29d", fontSize: 11 }} tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`} />
            <Tooltip />
            <Line type="monotone" dataKey="sales" name="Sales" stroke="#19794d" strokeWidth={3} dot={{ r: 4, fill: "#19794d", strokeWidth: 2, stroke: "white" }} activeDot={{ r: 6 }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
