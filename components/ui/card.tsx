import type { ReactNode } from "react";

interface CardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Card({ title, action, children, className = "" }: CardProps) {
  return (
    <section
      className={`rounded-[28px] bg-paper p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] ${className}`}
    >
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}

export function PeriodSelect({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <select
      aria-label={label}
      defaultValue={options[0]}
      className="cursor-pointer rounded-full border border-ink/10 bg-paper px-4 py-2 text-xs font-medium text-ink/70 outline-none transition-colors hover:border-ink/25 focus-visible:border-ink/40"
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

export function DeltaBadge({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${
        up
          ? "border-emerald-200 bg-emerald-50 text-emerald-600"
          : "border-rose-200 bg-rose-50 text-rose-500"
      }`}
    >
      {up ? "↑" : "↓"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}
