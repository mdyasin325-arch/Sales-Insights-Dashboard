"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  CalendarDays,
  CircleDollarSign,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";
import { Pill } from "@/components/atoms/pill";
import { KpiCard } from "@/components/molecules/kpi-card";
import { ChartTypeSwitcher } from "@/components/organisms/chart-type-switcher";
import { MonthlyBreakdown } from "@/components/organisms/monthly-breakdown";
import { SalesChart } from "@/components/organisms/sales-chart";
import type { ChartType, SalesDashboardData } from "@/types/sales";

const years = [2024, 2023, 2022];

export function DashboardContent() {
  const [year, setYear] = useState(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState("0");
  const [data, setData] = useState<SalesDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSales() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/sales?year=${year}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Could not load sales data.");
        const result = (await response.json()) as SalesDashboardData;
        setData(result);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadSales();
    return () => controller.abort();
  }, [year]);

  const minimumSales = Math.max(0, Number(threshold) || 0);
  const monthlySales = useMemo(
    () => data?.monthlySales.filter((item) => item.sales >= minimumSales) ?? [],
    [data, minimumSales],
  );
  const categorySales = useMemo(
    () => data?.categorySales.filter((item) => item.sales >= minimumSales) ?? [],
    [data, minimumSales],
  );

  return (
    <div className="min-h-screen bg-canvas lg:flex">
      <aside className="hidden w-[238px] shrink-0 flex-col bg-[#17251f] px-5 py-6 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#dff5e9] text-forest">
            <Activity size={21} />
          </div>
          <div>
            <p className="text-[15px] font-bold tracking-wide">Northstar</p>
            <p className="text-[11px] text-white/60">Sales workspace</p>
          </div>
        </div>
        <p className="mb-3 mt-12 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
          Workspace
        </p>
        <div className="rounded-xl bg-white/10 px-3 py-3 text-sm font-semibold text-white">
          <Activity className="mr-3 inline" size={17} /> Overview
        </div>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold">Sales insights</p>
          <p className="mt-1 text-xs leading-5 text-white/60">
            A simple view of yearly performance and sales trends.
          </p>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-[1600px] px-4 py-5 sm:px-7 sm:py-8 lg:px-9">
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-medium text-muted">Workspace / Overview</p>
            <h1 className="text-[27px] font-bold tracking-tight text-ink">Sales overview</h1>
            <p className="mt-1.5 text-sm text-muted">
              Track revenue, orders, and sales performance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm">
              <CalendarDays size={16} className="text-muted" />
              <label htmlFor="sales-year" className="text-xs font-medium">Year</label>
              <select
                id="sales-year"
                value={year}
                onChange={(event) => setYear(Number(event.target.value))}
                className="cursor-pointer bg-transparent text-sm font-semibold text-ink outline-none"
              >
                {years.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <Button type="button" onClick={() => window.print()} className="bg-ink text-white hover:bg-forest">
              <ArrowDownToLine size={15} /> Export view
            </Button>
          </div>
        </header>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-ink">Performance snapshot</h2>
            <Pill><span className="h-1.5 w-1.5 rounded-full bg-forest" /> Demo data</Pill>
          </div>
          <p className="text-xs text-muted">January – December {year}</p>
        </div>

        {error && <div role="alert" className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">{error}</div>}

        <section aria-label="Key performance indicators" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard label="Total sales" value={data?.totalSales ?? 0} format="currency" icon={Wallet} iconTone="bg-mint text-forest" change={data?.growthRate} helper="vs previous year" />
          <KpiCard label="Total orders" value={data?.totalOrders ?? 0} format="number" icon={ShoppingBag} iconTone="bg-[#eeeaff] text-[#7662c7]" helper="orders recorded" />
          <KpiCard label="Average order value" value={data?.averageOrderValue ?? 0} format="currency" icon={CircleDollarSign} iconTone="bg-[#fff1dc] text-[#c18127]" helper="per transaction" />
          <KpiCard label="Total profit" value={data?.totalProfit ?? 0} format="currency" icon={Activity} iconTone="bg-[#e4f0ff] text-[#4d83bd]" helper="estimated from sales" />
        </section>

        <section className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.8fr)]">
          <article className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h2 className="font-semibold text-ink">Sales trend</h2>
                <p className="mt-1 text-xs text-muted">Monthly revenue performance for {year}</p>
              </div>
              <ChartTypeSwitcher value={chartType} onChange={setChartType} />
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs text-muted">{chartType === "pie" ? "Sales by category" : "Revenue across the year"}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-ink">
                  {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(data?.totalSales ?? 0)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest"><span className="h-2 w-2 rounded-full bg-forest" /> Sales</span>
            </div>
            {loading ? (
              <div className="mt-4 h-[310px] animate-pulse rounded-xl bg-slate-50" />
            ) : monthlySales.length === 0 && categorySales.length === 0 ? (
              <div className="mt-4 flex h-[310px] items-center justify-center rounded-xl bg-slate-50 text-center">
                <div><p className="text-sm font-semibold text-ink">No results for this threshold</p><p className="mt-1 text-xs text-muted">Lower the minimum sales amount to see chart data.</p></div>
              </div>
            ) : (
              <div className="mt-3">
                <SalesChart chartType={chartType} monthlySales={monthlySales} categorySales={categorySales} />
              </div>
            )}
            <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4 text-[11px] text-muted">
              <span>{chartType === "pie" ? `${categorySales.length} categories shown` : `${monthlySales.length} of 12 months shown`}</span>
              <span>Values in USD</span>
            </div>
          </article>

          <div className="space-y-5">
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <div><h2 className="font-semibold text-ink">Custom filter</h2><p className="mt-1 text-xs text-muted">Set a minimum sales value</p></div>
                <span className="rounded-lg bg-mint p-2 text-forest"><Activity size={17} /></span>
              </div>
              <label htmlFor="sales-threshold" className="mt-5 block text-xs font-semibold text-slate-600">Minimum sales (USD)</label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted">$</span>
                <Input id="sales-threshold" type="number" min="0" step="500" value={threshold} onChange={(event) => setThreshold(event.target.value)} className="pl-7" placeholder="0" />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[0, 30000, 40000, 50000].map((value) => (
                  <button key={value} type="button" onClick={() => setThreshold(String(value))} className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${minimumSales === value ? "border-forest bg-mint text-forest" : "border-slate-200 text-slate-500 hover:border-slate-300"}`}>
                    {value === 0 ? "All" : `$${value / 1000}k`}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-5 text-muted">Filters the chart to months or categories at or above your threshold. KPI totals remain based on the full year.</p>
            </section>
            {data && !loading && <MonthlyBreakdown data={data.monthlySales} />}
          </div>
        </section>

        <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 pt-5 text-[11px] text-muted sm:flex-row">
          <p>© Northstar Sales Workspace</p>
          <p>Demo dashboard · Synthetic data inspired by a public retail dataset</p>
        </footer>
      </main>
    </div>
  );
}
