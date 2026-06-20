import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  AlertTriangle,
  BarChart3,
  Bot,
  CalendarRange,
  ChevronLeft,
  LayoutDashboard,
  ListChecks,
  Menu,
  Receipt,
  Repeat,
  Target,
  TrendingUp,
  UploadCloud,
  Wallet,
  X,
} from "lucide-react";
import clsx from "clsx";

import { DateRangeBar } from "./DateRangeBar";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/transactions", label: "Transactions", icon: Receipt },
  { to: "/insights", label: "Insights", icon: BarChart3 },
  { to: "/monthly-map", label: "Monthly Map", icon: CalendarRange },
  { to: "/recurring", label: "Recurring", icon: Repeat },
  { to: "/forecast", label: "Forecast", icon: TrendingUp },
  { to: "/goals", label: "Goals", icon: Target },
  { to: "/anomalies", label: "Anomalies", icon: AlertTriangle },
  { to: "/chat", label: "Chat", icon: Bot },
  { to: "/upload", label: "Upload", icon: UploadCloud },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative isolate min-h-screen bg-ink-950 bg-grid-fade">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={clsx(
            "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-line bg-ink-900/80 backdrop-blur-2xl transition-all duration-300 ease-out-expo",
            // Mobile: slide in/out
            "lg:relative lg:translate-x-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            // Desktop: collapse width
            collapsed ? "lg:w-[72px]" : "lg:w-[260px]",
            "w-[280px]"
          )}
        >
          {/* Logo area */}
          <div className="flex h-16 items-center gap-3 border-b border-line px-4 shrink-0">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-gain-500 shadow-lg shadow-brand-700/30 shrink-0">
              <Wallet className="h-4.5 w-4.5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-400/20 to-gain-400/20 animate-pulse-glow" />
            </div>
            <div
              className={clsx(
                "overflow-hidden transition-all duration-300 ease-out-expo",
                collapsed ? "lg:w-0 lg:opacity-0" : "lg:w-auto lg:opacity-100"
              )}
            >
              <div className="text-sm font-bold tracking-tight text-slate-100 font-display whitespace-nowrap">
                FinSight
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500 whitespace-nowrap">
                Personal Finance
              </div>
            </div>

            {/* Mobile close */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="ml-auto lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-surface-strong hover:text-slate-200 transition"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Desktop collapse toggle */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={clsx(
                "hidden lg:flex ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-surface-strong hover:text-slate-200 transition",
                collapsed && "lg:ml-0"
              )}
            >
              <ChevronLeft
                className={clsx(
                  "h-4 w-4 transition-transform duration-300",
                  collapsed && "rotate-180"
                )}
              />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-0.5 px-3 py-4 overflow-y-auto">
            {nav.map(({ to, label, icon: Icon, end }, i) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  clsx(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-brand-600/30 to-brand-500/10 text-slate-100 ring-1 ring-brand-500/30 shadow-sm shadow-brand-700/10"
                      : "text-slate-400 hover:bg-surface-strong hover:text-slate-200"
                  )
                }
                style={{ animationDelay: `${i * 30}ms` }}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span
                  className={clsx(
                    "overflow-hidden transition-all duration-300 ease-out-expo whitespace-nowrap",
                    collapsed ? "lg:w-0 lg:opacity-0" : "lg:w-auto lg:opacity-100"
                  )}
                >
                  {label}
                </span>
              </NavLink>
            ))}
          </nav>

          {/* Sidebar footer */}
          <div
            className={clsx(
              "border-t border-line px-4 py-3 shrink-0 overflow-hidden transition-all duration-300",
              collapsed ? "lg:px-2" : ""
            )}
          >
            <div
              className={clsx(
                "flex items-center gap-2 text-[10px] text-slate-500",
                collapsed && "lg:justify-center"
              )}
            >
              <div className="h-1.5 w-1.5 rounded-full bg-gain-500 animate-pulse shrink-0" />
              <span
                className={clsx(
                  "overflow-hidden transition-all duration-300 whitespace-nowrap",
                  collapsed ? "lg:w-0 lg:opacity-0" : "lg:w-auto lg:opacity-100"
                )}
              >
                FinSight v0.3
              </span>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-ink-950/70 px-4 sm:px-6 backdrop-blur-xl">
            {/* Mobile hamburger */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg p-2 text-slate-400 hover:bg-surface-strong hover:text-slate-200 transition"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Greeting */}
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-200 font-display">
                <Greeting />
              </p>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <DateRangeBar />
              <a
                href="http://127.0.0.1:8000/docs"
                target="_blank"
                rel="noreferrer"
                className="chip hidden sm:inline-flex"
                title="OpenAPI docs"
              >
                <ListChecks className="h-3 w-3" />
                API
              </a>
            </div>
          </header>
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function Greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return <>Good morning ☀️</>;
  if (hour < 17) return <>Good afternoon 🌤</>;
  return <>Good evening 🌙</>;
}
