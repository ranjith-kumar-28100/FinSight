import { Loader2 } from "lucide-react";

const tips = [
  "Crunching numbers…",
  "Analyzing transactions…",
  "Loading your data…",
  "Fetching insights…",
  "Almost there…",
];

export function Spinner({ label }: { label?: string }) {
  const tip = label ?? tips[Math.floor(Math.random() * tips.length)];
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-14 animate-fade-in">
      {/* Multi-ring spinner */}
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-brand-500/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-400 animate-spin" />
        <div
          className="absolute inset-1 rounded-full border-2 border-transparent border-t-gain-400 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "1.2s" }}
        />
        <div className="absolute inset-[30%] rounded-full bg-brand-500/15 animate-pulse" />
      </div>
      <span className="text-sm text-slate-400">{tip}</span>
    </div>
  );
}
