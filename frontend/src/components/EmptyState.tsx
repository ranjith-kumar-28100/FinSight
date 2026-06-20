import { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center animate-fade-in">
      {/* Animated floating icon */}
      <div className="relative">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-strong text-brand-400 animate-float">
          {icon ?? <Inbox className="h-7 w-7" />}
        </div>
        {/* Decorative rings */}
        <div className="absolute -inset-2 rounded-3xl border border-dashed border-brand-500/15 animate-pulse-glow" />
        <div className="absolute -inset-4 rounded-3xl border border-dashed border-brand-500/8" />
      </div>
      <div className="space-y-1.5">
        <p className="text-sm font-semibold text-slate-100 font-display">{title}</p>
        {description && (
          <p className="mt-1 max-w-md text-xs text-slate-400 leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
