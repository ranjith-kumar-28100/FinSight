import { useQuery } from "@tanstack/react-query";

import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Spinner } from "@/components/Spinner";
import { getInsights } from "@/api/endpoints";
import { useDateRange } from "@/hooks/useDateRange";
import { inr } from "@/lib/format";

export function InsightsPage() {
  const { start, end } = useDateRange();
  const q = useQuery({
    queryKey: ["insights-table", start, end],
    queryFn: () => getInsights(start, end),
    enabled: start !== null && end !== null,
  });

  if (q.isLoading) return <Spinner />;

  const categories = q.data?.categories ?? [];
  const top_merchants = q.data?.top_merchants ?? [];
  const totalSpend = categories.reduce((acc, c) => acc + c.total, 0);

  return (
    <div className="space-y-6">
      <div className="animate-enter">
        <h1 className="page-title">Insights</h1>
        <p className="page-subtitle">
          Full category and merchant breakdown — {start} → {end}
        </p>
      </div>

      <Card title="Category breakdown" animationDelay={50}>
        {categories.length === 0 ? (
          <EmptyState title="No categorised debits in range" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="table-header">
                <tr className="border-b border-line">
                  <th className="py-2 text-left">Category</th>
                  <th className="py-2 text-right hidden sm:table-cell">Transactions</th>
                  <th className="py-2 text-right">Total spend</th>
                  <th className="py-2 text-right hidden md:table-cell">Avg / txn</th>
                  <th className="py-2 text-right pr-4">Share</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => {
                  const pctOfTotal = totalSpend > 0 ? (c.total / totalSpend) * 100 : 0;
                  return (
                    <tr key={c.category} className="table-row group">
                      <td className="py-2.5 text-slate-100 font-medium">{c.category}</td>
                      <td className="py-2.5 text-right text-slate-300 tabular hidden sm:table-cell">
                        {c.count}
                      </td>
                      <td className="py-2.5 text-right text-loss-400 font-semibold tabular">
                        {inr(c.total, true)}
                      </td>
                      <td className="py-2.5 text-right text-slate-400 tabular hidden md:table-cell">
                        {inr(c.total / Math.max(c.count, 1), true)}
                      </td>
                      <td className="py-2.5 text-right pr-4">
                        <div className="flex items-center justify-end gap-2">
                          <div className="hidden sm:block w-20 h-1.5 rounded-full bg-ink-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"
                              style={{ width: `${Math.min(pctOfTotal, 100)}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-400 tabular w-10 text-right">
                            {pctOfTotal.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card title="Top merchants" animationDelay={100}>
        {top_merchants.length === 0 ? (
          <EmptyState title="No merchants in range" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="table-header">
                <tr className="border-b border-line">
                  <th className="py-2 text-left">Merchant</th>
                  <th className="py-2 text-right hidden sm:table-cell">Transactions</th>
                  <th className="py-2 text-right">Total</th>
                  <th className="py-2 text-right pr-4">Share</th>
                </tr>
              </thead>
              <tbody>
                {top_merchants.map((m) => {
                  const pctOfTotal = totalSpend > 0 ? (m.total / totalSpend) * 100 : 0;
                  return (
                    <tr key={m.counterparty} className="table-row group">
                      <td className="py-2.5 text-slate-100 font-medium">{m.counterparty}</td>
                      <td className="py-2.5 text-right text-slate-300 tabular hidden sm:table-cell">
                        {m.count}
                      </td>
                      <td className="py-2.5 text-right text-loss-400 font-semibold tabular">
                        {inr(m.total, true)}
                      </td>
                      <td className="py-2.5 text-right pr-4">
                        <div className="flex items-center justify-end gap-2">
                          <div className="hidden sm:block w-16 h-1.5 rounded-full bg-ink-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-loss-500 to-loss-400 transition-all duration-500"
                              style={{ width: `${Math.min(pctOfTotal, 100)}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-400 tabular w-10 text-right">
                            {pctOfTotal.toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
