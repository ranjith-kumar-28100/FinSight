import { Calendar, RotateCcw } from "lucide-react";
import { useDateRange } from "@/hooks/useDateRange";

const PRESETS: { label: string; getDays: () => number }[] = [
  { label: "30d", getDays: () => 30 },
  { label: "90d", getDays: () => 90 },
  { label: "6mo", getDays: () => 180 },
  { label: "1yr", getDays: () => 365 },
];

export function DateRangeBar() {
  const { start, end, setRange, minDate, maxDate } = useDateRange();

  // Allow the picker to extend ±365 days past the data so users can frame
  // look-ahead comparisons or "what if I include next quarter" scenarios.
  const addDays = (iso: string, days: number) => {
    const d = new Date(iso);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const minLimit = minDate ? addDays(minDate, -365) : undefined;
  const maxLimit = maxDate ? addDays(maxDate, 365) : undefined;

  if (!minDate || !maxDate) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs text-slate-500 animate-fade-in">
        <Calendar className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Upload statements to enable date filtering</span>
        <span className="sm:hidden">No data</span>
      </div>
    );
  }

  const applyPreset = (days: number) => {
    if (!maxDate) return;
    const newStart = addDays(maxDate, -days);
    setRange(
      newStart < (minDate ?? newStart) ? minDate : newStart,
      maxDate
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-3 py-1.5 animate-fade-in">
      <Calendar className="h-3.5 w-3.5 text-brand-400 shrink-0" />
      <span className="text-xs font-medium text-slate-300 hidden sm:inline">Range</span>

      {/* Quick presets */}
      <div className="hidden md:flex items-center gap-1">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => applyPreset(p.getDays())}
            className="rounded-md px-2 py-0.5 text-[10px] font-medium text-slate-400 hover:bg-surface-strong hover:text-slate-200 transition-all duration-150"
          >
            {p.label}
          </button>
        ))}
        <div className="w-px h-4 bg-line mx-1" />
      </div>

      <input
        type="date"
        value={start ?? minDate}
        min={minLimit}
        max={maxLimit}
        onChange={(e) => setRange(e.target.value || null, end)}
        className="rounded-md border border-line bg-ink-800/80 px-2 py-0.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500 transition"
      />
      <span className="text-xs text-slate-500">→</span>
      <input
        type="date"
        value={end ?? maxDate}
        min={minLimit}
        max={maxLimit}
        onChange={(e) => setRange(start, e.target.value || null)}
        className="rounded-md border border-line bg-ink-800/80 px-2 py-0.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-500 transition"
      />
      {(start !== minDate || end !== maxDate) && (
        <button
          onClick={() => setRange(minDate, maxDate)}
          className="ml-1 flex items-center gap-1 text-[11px] font-medium text-brand-400 hover:text-brand-300 transition"
        >
          <RotateCcw className="h-3 w-3" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      )}
    </div>
  );
}
