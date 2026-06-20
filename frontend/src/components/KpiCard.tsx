import clsx from "clsx";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  delta?: number;
  deltaLabel?: string;
  icon?: LucideIcon;
  tone?: "neutral" | "gain" | "loss" | "gold";
  animationDelay?: number;
}

const toneRing: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  neutral: "ring-brand-500/20",
  gain: "ring-gain-500/25",
  loss: "ring-loss-500/25",
  gold: "ring-gold-500/25",
};
const toneIconBg: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  neutral: "bg-brand-500/10 text-brand-400",
  gain: "bg-gain-500/10 text-gain-400",
  loss: "bg-loss-500/10 text-loss-400",
  gold: "bg-gold-500/10 text-gold-400",
};
const toneGlow: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  neutral: "shadow-glow",
  gain: "shadow-glow-gain",
  loss: "shadow-glow-loss",
  gold: "shadow-glow-gold",
};
const toneSparkline: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  neutral: "rgba(99,102,241,0.08)",
  gain: "rgba(16,185,129,0.08)",
  loss: "rgba(239,68,68,0.08)",
  gold: "rgba(245,158,11,0.08)",
};
const toneSparklineStroke: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  neutral: "rgba(99,102,241,0.25)",
  gain: "rgba(16,185,129,0.25)",
  loss: "rgba(239,68,68,0.25)",
  gold: "rgba(245,158,11,0.25)",
};

export function KpiCard({
  label,
  value,
  delta,
  deltaLabel,
  icon: Icon,
  tone = "neutral",
  animationDelay = 0,
}: KpiCardProps) {
  const positive = delta !== undefined && delta >= 0;
  return (
    <div
      className={clsx(
        "glass-glow relative overflow-hidden p-5 ring-1 group",
        "hover:" + toneGlow[tone],
        toneRing[tone],
        "animate-enter"
      )}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Decorative sparkline wave */}
      <svg
        className="absolute bottom-0 left-0 w-full h-16 pointer-events-none opacity-60"
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
      >
        <path
          d="M0 35 Q 25 20, 50 28 T 100 22 T 150 30 T 200 18 L 200 40 L 0 40 Z"
          fill={toneSparkline[tone]}
        />
        <path
          d="M0 35 Q 25 20, 50 28 T 100 22 T 150 30 T 200 18"
          fill="none"
          stroke={toneSparklineStroke[tone]}
          strokeWidth="1"
        />
      </svg>

      <div className="relative flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            {label}
          </p>
          <p className="text-2xl font-bold tabular text-slate-50 font-display">
            {value}
          </p>
          {(delta !== undefined || deltaLabel) && (
            <div className="flex items-center gap-1.5 pt-0.5 text-xs">
              {delta !== undefined && (
                <span
                  className={clsx(
                    "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-medium transition-all duration-200",
                    positive
                      ? "bg-gain-500/10 text-gain-400"
                      : "bg-loss-500/10 text-loss-400"
                  )}
                >
                  {positive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {Math.abs(delta).toFixed(1)}%
                </span>
              )}
              {deltaLabel && <span className="text-slate-400">{deltaLabel}</span>}
            </div>
          )}
        </div>
        {Icon && (
          <div className="relative">
            <div
              className={clsx(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110",
                toneIconBg[tone]
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            {/* Glow ring behind icon */}
            <div
              className={clsx(
                "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg",
                toneIconBg[tone]
              )}
            />
          </div>
        )}
      </div>
    </div>
  );
}
