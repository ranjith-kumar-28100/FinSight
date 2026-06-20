import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
  glow?: boolean;
  animate?: boolean;
  animationDelay?: number;
}

export function Card({
  title,
  subtitle,
  actions,
  className,
  bodyClassName,
  children,
  glow = false,
  animate = true,
  animationDelay,
}: CardProps) {
  return (
    <div
      className={clsx(
        glow ? "glass-glow" : "glass",
        animate && "animate-enter",
        className
      )}
      style={animationDelay ? { animationDelay: `${animationDelay}ms` } : undefined}
    >
      {(title || subtitle || actions) && (
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-slate-100 leading-tight font-display">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={clsx("p-5", bodyClassName)}>{children}</div>
    </div>
  );
}
