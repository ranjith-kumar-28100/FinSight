import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Spinner } from "@/components/Spinner";
import { getForecast } from "@/api/endpoints";
import { useDateRange } from "@/hooks/useDateRange";
import { compactInr, inr, shortMonth } from "@/lib/format";
import clsx from "clsx";

const tooltipStyle = {
  background: "rgba(11, 16, 32, 0.95)",
  border: "1px solid rgba(148,163,184,0.15)",
  borderRadius: 12,
  fontSize: 12,
  backdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
};

const HORIZON_OPTIONS = [1, 2, 3, 6, 9, 12];

export function ForecastPage() {
  const { start, end } = useDateRange();
  const [horizon, setHorizon] = useState(3);

  const q = useQuery({
    queryKey: ["forecast", horizon, start, end],
    queryFn: () => getForecast(horizon, start, end),
    enabled: start !== null && end !== null,
  });

  if (q.isLoading) return <Spinner />;

  if (!q.data || q.data.history.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No history in this range"
          description="Upload a bank statement or widen the date filter to give the forecast model a baseline."
        />
      </Card>
    );
  }

  const chartData = [
    ...q.data.history.map((m) => ({
      month: shortMonth(m.month),
      historical: Number(m.net_savings),
    })),
    ...q.data.projections.map((p) => ({
      month: shortMonth(p.month),
      forecast: Number(p.savings_mid),
      range: [Number(p.savings_low), Number(p.savings_high)],
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 animate-enter">
        <div>
          <h1 className="page-title">Forecast</h1>
          <p className="page-subtitle">
            Projects net savings from the {start} → {end} baseline forward by {horizon} months.
          </p>
        </div>

        {/* Horizon selector as pill buttons */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Horizon</span>
          <div className="flex rounded-lg border border-line overflow-hidden">
            {HORIZON_OPTIONS.map((h) => (
              <button
                key={h}
                onClick={() => setHorizon(h)}
                className={clsx(
                  "px-3 py-1.5 text-xs font-medium transition-all duration-200",
                  horizon === h
                    ? "bg-brand-500/20 text-brand-300"
                    : "text-slate-400 hover:bg-surface-strong hover:text-slate-200"
                )}
              >
                {h}mo
              </button>
            ))}
          </div>
        </div>
      </div>

      <Card
        title="Savings projection"
        subtitle="Solid = historical · Dashed = forecast mid · Shaded = low/high band"
        animationDelay={50}
      >
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <defs>
                <linearGradient id="forecastBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(148,163,184,0.06)" strokeDasharray="4 4" />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => compactInr(v as number)}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v) => (Array.isArray(v) ? `${inr(v[0])} – ${inr(v[1])}` : inr(v as number))}
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Area
                type="monotone"
                dataKey="range"
                name="Forecast band"
                fill="url(#forecastBand)"
                stroke="rgba(192, 132, 252, 0.35)"
                strokeWidth={1}
              />
              <Line
                type="monotone"
                dataKey="historical"
                name="Historical"
                stroke="#818cf8"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#818cf8", strokeWidth: 0 }}
                activeDot={{ r: 5, fill: "#818cf8", stroke: "#fff", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="forecast"
                name="Forecast (mid)"
                stroke="#c084fc"
                strokeDasharray="6 3"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#c084fc", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#c084fc", stroke: "#fff", strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Projected months" bodyClassName="p-0" animationDelay={100}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="table-header">
              <tr className="border-b border-line">
                <th className="py-2.5 pl-4 text-left">Month</th>
                <th className="py-2.5 text-right">Income (mid)</th>
                <th className="py-2.5 text-right hidden md:table-cell">Fixed</th>
                <th className="py-2.5 text-right hidden md:table-cell">Discretionary</th>
                <th className="py-2.5 text-right hidden sm:table-cell">Savings low</th>
                <th className="py-2.5 text-right">Savings mid</th>
                <th className="py-2.5 pr-4 text-right hidden sm:table-cell">Savings high</th>
              </tr>
            </thead>
            <tbody>
              {q.data.projections.map((p) => {
                const mid = Number(p.savings_mid);
                return (
                  <tr key={p.month} className="table-row">
                    <td className="py-2.5 pl-4 text-slate-100 font-medium">
                      {shortMonth(p.month)}
                    </td>
                    <td className="py-2.5 text-right text-slate-300 tabular">{inr(p.income_mid)}</td>
                    <td className="py-2.5 text-right text-slate-300 tabular hidden md:table-cell">{inr(p.fixed)}</td>
                    <td className="py-2.5 text-right text-slate-300 tabular hidden md:table-cell">{inr(p.discretionary_mid)}</td>
                    <td className="py-2.5 text-right text-slate-400 tabular hidden sm:table-cell">{inr(p.savings_low)}</td>
                    <td
                      className={clsx(
                        "py-2.5 text-right font-semibold tabular",
                        mid >= 0 ? "text-brand-300" : "text-loss-400"
                      )}
                    >
                      {inr(p.savings_mid)}
                    </td>
                    <td className="py-2.5 pr-4 text-right text-gain-400 tabular hidden sm:table-cell">
                      {inr(p.savings_high)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
