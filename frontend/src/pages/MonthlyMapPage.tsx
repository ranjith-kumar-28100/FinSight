import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  CartesianGrid,
  Line,
  ComposedChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import clsx from "clsx";

import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Spinner } from "@/components/Spinner";
import { getCategoryHeatmap, getMonthlyMaps } from "@/api/endpoints";
import { useDateRange } from "@/hooks/useDateRange";
import { compactInr, inr, shortMonth } from "@/lib/format";

const tooltipStyle = {
  background: "rgba(11, 16, 32, 0.95)",
  border: "1px solid rgba(148,163,184,0.15)",
  borderRadius: 12,
  fontSize: 12,
  backdropFilter: "blur(12px)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
};

export function MonthlyMapPage() {
  const { start, end } = useDateRange();

  const mapsQ = useQuery({
    queryKey: ["monthly-maps", start, end],
    queryFn: () => getMonthlyMaps(start, end),
    enabled: start !== null && end !== null,
  });
  const heatQ = useQuery({
    queryKey: ["category-heatmap", start, end],
    queryFn: () => getCategoryHeatmap(start, end),
    enabled: start !== null && end !== null,
  });

  if (mapsQ.isLoading) return <Spinner />;

  if (!mapsQ.data || mapsQ.data.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No transactions in this range"
          description="Upload a bank statement or widen the date filter to see monthly aggregates."
        />
      </Card>
    );
  }

  const data = mapsQ.data.map((m) => ({
    month: shortMonth(m.month),
    income: Number(m.income),
    fixed: Number(m.fixed_obligations),
    discretionary: Number(m.discretionary),
    savings: Number(m.net_savings),
  }));

  // Heatmap pivot
  const months = Array.from(new Set(heatQ.data?.map((c) => c.month) ?? [])).sort();
  const cats = Array.from(new Set(heatQ.data?.map((c) => c.category) ?? []));
  const cellByKey = new Map<string, number>();
  heatQ.data?.forEach((c) => cellByKey.set(`${c.month}|${c.category}`, c.total));
  const heatMax = Math.max(1, ...Array.from(cellByKey.values()));

  // Heatmap color function — green (low) → amber → red (high)
  const heatColor = (intensity: number) => {
    if (intensity < 0.33) {
      return `rgba(16, 185, 129, ${0.08 + intensity * 0.5})`;
    } else if (intensity < 0.66) {
      return `rgba(245, 158, 11, ${0.08 + intensity * 0.5})`;
    } else {
      return `rgba(239, 68, 68, ${0.08 + intensity * 0.5})`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="animate-enter">
        <h1 className="page-title">Monthly Money Map</h1>
        <p className="page-subtitle">
          Per-month income, fixed obligations, discretionary spend, net savings —
          recomputed for {start} → {end}.
        </p>
      </div>

      <Card title="Cashflow composition" animationDelay={50}>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} stackOffset="sign">
              <defs>
                <linearGradient id="fixedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0.6} />
                </linearGradient>
                <linearGradient id="discGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.6} />
                </linearGradient>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.6} />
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
                formatter={(v) => inr(v as number)}
              />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
              <Bar dataKey="fixed" name="Fixed obligations" stackId="spend" fill="url(#fixedGrad)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="discretionary" name="Discretionary" stackId="spend" fill="url(#discGrad)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="savings" name="Net savings" stackId="spend" fill="url(#savingsGrad)" radius={[4, 4, 0, 0]} />
              <Line
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#818cf8"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#818cf8", strokeWidth: 0 }}
                activeDot={{ r: 5, fill: "#818cf8", stroke: "#fff", strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card title="Per-month summary" bodyClassName="p-0" animationDelay={100}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="table-header">
              <tr className="border-b border-line">
                <th className="py-2.5 pl-4 text-left">Month</th>
                <th className="py-2.5 text-right">Income</th>
                <th className="py-2.5 text-right">Spend</th>
                <th className="py-2.5 text-right hidden md:table-cell">Fixed</th>
                <th className="py-2.5 text-right hidden md:table-cell">Discretionary</th>
                <th className="py-2.5 text-right">Net Savings</th>
                <th className="py-2.5 text-right pr-4">Savings Rate</th>
              </tr>
            </thead>
            <tbody>
              {mapsQ.data.map((m) => {
                const net = Number(m.net_savings);
                const rate = Number(m.savings_rate);
                return (
                  <tr key={m.month} className="table-row">
                    <td className="py-2.5 pl-4 font-medium text-slate-100">
                      {shortMonth(m.month)}
                    </td>
                    <td className="py-2.5 text-right text-gain-400 tabular">{inr(m.income)}</td>
                    <td className="py-2.5 text-right text-loss-400 tabular">{inr(m.total_spend)}</td>
                    <td className="py-2.5 text-right text-slate-300 tabular hidden md:table-cell">{inr(m.fixed_obligations)}</td>
                    <td className="py-2.5 text-right text-slate-300 tabular hidden md:table-cell">{inr(m.discretionary)}</td>
                    <td
                      className={clsx(
                        "py-2.5 text-right tabular font-semibold",
                        net >= 0 ? "text-gain-400" : "text-loss-400"
                      )}
                    >
                      {inr(net)}
                    </td>
                    <td className="py-2.5 pr-4 text-right">
                      <span
                        className={clsx(
                          "inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium tabular",
                          rate >= 0.2
                            ? "bg-gain-500/10 text-gain-400"
                            : rate >= 0
                            ? "bg-gold-500/10 text-gold-400"
                            : "bg-loss-500/10 text-loss-400"
                        )}
                      >
                        {(rate * 100).toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {cats.length > 0 && months.length > 0 && (
        <Card
          title="Category × month heatmap"
          subtitle="Darker = more spend. Green → amber → red scale. Hover for exact figures."
          animationDelay={150}
        >
          <div className="overflow-x-auto">
            <table className="border-separate border-spacing-1 text-xs">
              <thead>
                <tr>
                  <th></th>
                  {months.map((m) => (
                    <th key={m} className="px-2 py-1.5 text-slate-400 font-medium">
                      {shortMonth(m)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cats.map((cat) => (
                  <tr key={cat}>
                    <td className="pr-3 text-right text-slate-300 whitespace-nowrap font-medium">
                      {cat}
                    </td>
                    {months.map((m) => {
                      const v = cellByKey.get(`${m}|${cat}`) ?? 0;
                      const intensity = v / heatMax;
                      return (
                        <td
                          key={m}
                          title={`${cat} · ${shortMonth(m)} · ${inr(v)}`}
                          className="h-9 w-20 rounded-lg tabular text-center text-[10px] font-medium transition-all duration-200 hover:scale-105 hover:ring-1 hover:ring-white/20 cursor-default"
                          style={{
                            backgroundColor: heatColor(intensity),
                            color: intensity > 0.5 ? "#fff" : "#cbd5e1",
                          }}
                        >
                          {v > 0 ? compactInr(v) : ""}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
