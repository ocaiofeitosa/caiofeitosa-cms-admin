import Link from "next/link";
import { ArrowRight, FolderKanban, Tags } from "lucide-react";
import { Card, DeltaBadge, PeriodSelect } from "@/components/ui/card";
import { OVERVIEW, RECENT_CATEGORIES } from "@/lib/mock-data";

function Stat({
  icon: Icon,
  label,
  value,
  delta,
  featured,
}: {
  icon: typeof FolderKanban;
  label: string;
  value: number;
  delta: number;
  featured?: boolean;
}) {
  return (
    <div
      className={`flex-1 rounded-3xl p-5 ${
        featured
          ? "bg-paper shadow-[0_8px_24px_-10px_rgba(0,0,0,0.15)]"
          : ""
      }`}
    >
      <div className="flex items-center gap-2 text-sm font-medium text-ink/70">
        <Icon size={16} strokeWidth={1.75} />
        {label}
      </div>
      <div className="mt-3 flex items-end gap-3">
        <span className="font-display text-5xl font-medium tracking-tight">
          {value}
        </span>
        <div className="mb-1.5 flex flex-col gap-1">
          <DeltaBadge value={delta} />
          <span className="text-[11px] text-ink/45">vs mês anterior</span>
        </div>
      </div>
    </div>
  );
}

export function OverviewCard() {
  return (
    <Card
      title="Visão geral"
      action={
        <PeriodSelect
          label="Período"
          options={["Último mês", "Últimos 7 dias", "Último ano"]}
        />
      }
    >
      <div className="flex rounded-[28px] border border-ink/10 bg-surface p-1.5">
        <Stat
          featured
          icon={FolderKanban}
          label="Projetos"
          value={OVERVIEW.projects.value}
          delta={OVERVIEW.projects.delta}
        />
        <Stat
          icon={Tags}
          label="Categorias"
          value={OVERVIEW.categories.value}
          delta={OVERVIEW.categories.delta}
        />
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold">
          {OVERVIEW.newThisMonth} novos projetos neste mês!
        </p>
        <p className="text-xs text-ink/50">
          Organize-os em categorias para facilitar a navegação no portfólio.
        </p>
      </div>

      <ul className="mt-6 flex items-center justify-between gap-2 px-2 pb-1">
        {RECENT_CATEGORIES.map((c) => (
          <li key={c.id}>
            <Link
              href="/categories"
              className="group flex flex-col items-center gap-2"
            >
              <span className="grid size-14 place-items-center rounded-full bg-surface font-display text-lg font-medium text-ink/70 ring-1 ring-ink/10 transition group-hover:bg-ink group-hover:text-paper">
                {c.name.slice(0, 2)}
              </span>
              <span className="text-xs font-medium text-ink/70">{c.name}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link
            href="/categories"
            className="group flex flex-col items-center gap-2"
          >
            <span className="grid size-14 place-items-center rounded-full ring-1 ring-ink/15 transition group-hover:bg-ink group-hover:text-paper">
              <ArrowRight size={18} />
            </span>
            <span className="text-xs font-medium text-ink/70">Ver todas</span>
          </Link>
        </li>
      </ul>
    </Card>
  );
}
