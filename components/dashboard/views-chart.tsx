"use client";

import { useState } from "react";
import { Card, PeriodSelect } from "@/components/ui/card";
import { VIEWS_SERIES } from "@/lib/mock-data";

const MAX = Math.max(...VIEWS_SERIES.map((d) => d.value));
const TOTAL = VIEWS_SERIES.reduce((s, d) => s + d.value, 0);
const DEFAULT_ACTIVE = VIEWS_SERIES.findIndex((d) => d.value === MAX);

export function ViewsChart() {
  const [active, setActive] = useState(DEFAULT_ACTIVE);

  return (
    <Card
      title="Visualizações do portfólio"
      action={
        <PeriodSelect
          label="Período"
          options={["Últimos 7 dias", "Últimos 30 dias"]}
        />
      }
    >
      <div className="relative flex h-64 items-end justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-b from-paper to-surface px-2 pt-10">
        <div className="pointer-events-none absolute bottom-4 left-4 z-10">
          <p className="text-xs text-ink/45">Total na semana</p>
          <p className="font-display text-5xl font-medium tracking-tight text-ink/25">
            {TOTAL.toLocaleString("pt-BR")}
          </p>
        </div>

        {VIEWS_SERIES.map((d, i) => {
          const isActive = i === active;
          const height = `${Math.max((d.value / MAX) * 100, 12)}%`;
          return (
            <button
              key={d.label}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`${d.label}: ${d.value} visualizações`}
              className="relative flex h-full flex-1 flex-col items-center justify-end outline-none"
            >
              {isActive && (
                <span className="absolute z-10 mb-1 flex flex-col items-center" style={{ bottom: height }}>
                  <span className="mb-1 rounded-md bg-ink px-2 py-0.5 text-[11px] font-medium text-paper">
                    {d.value.toLocaleString("pt-BR")}
                  </span>
                  <span className="mb-1 size-2.5 rounded-full border-2 border-emerald-500 bg-paper" />
                </span>
              )}
              <span
                className={`w-full rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-b from-emerald-400 to-emerald-500/70"
                    : "bg-ink/[0.07]"
                }`}
                style={{ height }}
              />
              <span className="py-2 text-[11px] font-medium text-ink/45">
                {d.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
