import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Banknote,
  Clapperboard,
  CreditCard,
  Home,
  Plug,
  Shield,
  TrendingUp,
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Spinner } from "@/components/Spinner";
import { getRecurring } from "@/api/endpoints";
import { useDateRange } from "@/hooks/useDateRange";
import { inr } from "@/lib/format";

const GROUPS: { key: string; label: string; icon: LucideIcon; accent: string }[] = [
  { key: "emi", label: "EMI / Loans", icon: CreditCard, accent: "border-l-loss-400" },
  { key: "sip", label: "SIP / Investments", icon: TrendingUp, accent: "border-l-gain-400" },
  { key: "insurance", label: "Insurance", icon: Shield, accent: "border-l-brand-400" },
  { key: "rent", label: "Rent & Housing", icon: Home, accent: "border-l-gold-400" },
  { key: "utility", label: "Utilities", icon: Plug, accent: "border-l-sky-400" },
  { key: "subscription", label: "Subscriptions", icon: Clapperboard, accent: "border-l-purple-400" },
  { key: "other", label: "Other Recurring", icon: Banknote, accent: "border-l-slate-400" },
];

export function RecurringPage() {
  const { start, end } = useDateRange();
  const q = useQuery({
    queryKey: ["recurring", start, end],
    queryFn: () => getRecurring(start, end),
    enabled: start !== null && end !== null,
  });

  const grouped = useMemo(() => {
    const out = new Map<string, typeof q.data>();
    (q.data ?? []).forEach((s) => {
      const k = s.recurring_type || "other";
      const arr = out.get(k) ?? [];
      arr.push(s);
      out.set(k, arr);
    });
    return out;
  }, [q.data]);

  const fixedMonthly = (q.data ?? [])
    .filter((s) =>
      ["emi", "sip", "insurance", "rent", "utility"].includes(s.recurring_type ?? "")
    )
    .reduce((acc, s) => acc + Number(s.avg_amount), 0);

  if (q.isLoading) return <Spinner />;
  if (!q.data || q.data.length === 0) {
    return (
      <Card>
        <EmptyState
          title="No recurring series in this range"
          description="Series with at least one occurrence between the selected dates will appear here."
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 animate-enter">
        <div>
          <h1 className="page-title">Recurring</h1>
          <p className="page-subtitle">
            EMIs, SIPs, subscriptions and other repeat charges active in {start} → {end}.
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Est. fixed monthly
          </p>
          <p className="text-2xl font-bold tabular text-slate-100 font-display gradient-text">
            {inr(fixedMonthly)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {GROUPS.map(({ key, label, icon: Icon, accent }, groupIdx) => {
          const series = grouped.get(key);
          if (!series || series.length === 0) return null;
          return (
            <Card
              key={key}
              className={clsx("border-l-2", accent)}
              title={
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-brand-400" />
                  {label}{" "}
                  <span className="rounded-full bg-surface-strong px-2 py-0.5 text-[10px] text-slate-400">
                    {series.length}
                  </span>
                </span>
              }
              bodyClassName="p-0"
              animationDelay={groupIdx * 60}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="table-header">
                    <tr className="border-b border-line">
                      <th className="py-2 pl-4 text-left">Counterparty</th>
                      <th className="py-2 text-left hidden md:table-cell">Category</th>
                      <th className="py-2 text-right">Avg amount</th>
                      <th className="py-2 text-left hidden sm:table-cell">Cadence</th>
                      <th className="py-2 text-left hidden lg:table-cell">First seen</th>
                      <th className="py-2 text-left hidden lg:table-cell">Last seen</th>
                      <th className="py-2 pr-4 text-right">Txns</th>
                    </tr>
                  </thead>
                  <tbody>
                    {series
                      .slice()
                      .sort((a, b) => Number(b.avg_amount) - Number(a.avg_amount))
                      .map((s) => (
                        <tr key={s.series_id} className="table-row">
                          <td className="py-2.5 pl-4 text-slate-100 font-medium">{s.counterparty}</td>
                          <td className="py-2.5 text-slate-400 hidden md:table-cell">{s.category}</td>
                          <td className="py-2.5 text-right text-loss-400 font-semibold tabular">
                            {inr(s.avg_amount)}
                          </td>
                          <td className="py-2.5 hidden sm:table-cell">
                            <span className="inline-flex items-center rounded-md bg-surface px-2 py-0.5 text-xs text-slate-300">
                              {s.cadence}
                            </span>
                          </td>
                          <td className="py-2.5 text-slate-400 tabular hidden lg:table-cell">
                            {s.first_seen || "—"}
                          </td>
                          <td className="py-2.5 text-slate-400 tabular hidden lg:table-cell">
                            {s.last_seen || "—"}
                          </td>
                          <td className="py-2.5 pr-4 text-right text-slate-300 tabular">
                            {s.txn_count}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
