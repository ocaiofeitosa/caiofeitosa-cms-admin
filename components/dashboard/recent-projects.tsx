import Link from "next/link";
import { Card } from "@/components/ui/card";
import {
  RECENT_PROJECTS,
  STATUS_LABEL,
  type ProjectStatus,
} from "@/lib/mock-data";

const STATUS_STYLE: Record<ProjectStatus, string> = {
  published: "border-emerald-200 bg-emerald-50 text-emerald-600",
  draft: "border-ink/15 bg-surface text-ink/55",
  archived: "border-rose-200 bg-rose-50 text-rose-500",
};

export function RecentProjects() {
  return (
    <Card title="Projetos recentes">
      <ul className="flex flex-col gap-1">
        {RECENT_PROJECTS.map((p) => (
          <li key={p.id}>
            <Link
              href={`/projects/${p.id}`}
              className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-ink/[0.04]"
            >
              <span
                aria-hidden
                className={`size-11 shrink-0 rounded-xl bg-gradient-to-br ${p.gradient}`}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {p.title}
                </span>
                <span className="block text-xs text-ink/45">{p.category}</span>
              </span>
              <span className="flex flex-col items-end gap-1">
                <span className="text-sm font-semibold tabular-nums">
                  {p.views.toLocaleString("pt-BR")}
                </span>
                <span
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${STATUS_STYLE[p.status]}`}
                >
                  {STATUS_LABEL[p.status]}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/projects"
        className="mt-3 block rounded-full border border-ink/10 py-2.5 text-center text-sm font-medium text-ink/70 transition-colors hover:border-ink/25 hover:text-ink"
      >
        Todos os projetos
      </Link>
    </Card>
  );
}
