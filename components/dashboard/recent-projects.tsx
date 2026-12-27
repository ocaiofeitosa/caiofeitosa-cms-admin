import { ImageOff } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { Project } from "@/lib/types/projects";

const LIMIT = 5;

/** Espera os projetos na ordem da API: do mais recente para o mais antigo. */
export function RecentProjects({ projects }: { projects: Project[] }) {
  return (
    <Card
      title="Projetos recentes"
      action={
        <Link
          href="/projects"
          className="rounded-md text-xs font-medium text-ink/55 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Ver todos
        </Link>
      }
    >
      {projects.length < 1 ? (
        <p className="py-6 text-center text-sm text-ink/55">
          Nenhum projeto cadastrado.
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {projects.slice(0, LIMIT).map((project) => (
            <li key={project.id}>
              <Link
                href={`/projects/${project.id}`}
                className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-ink/4 focus-visible:outline-2 focus-visible:outline-ink"
              >
                {project.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.thumbnail}
                    alt=""
                    loading="lazy"
                    className="size-11 shrink-0 rounded-xl bg-surface object-cover"
                  />
                ) : (
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-ink/25">
                    <ImageOff size={18} strokeWidth={1.5} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {project.title}
                  </span>
                  <span className="block truncate text-xs text-ink/45">
                    {project.category?.title}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink/4 px-2.5 py-1 text-[11px] font-medium text-ink/70">
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full ${
                      project.published ? "bg-emerald-500" : "bg-ink/30"
                    }`}
                  />
                  {project.published ? "Publicado" : "Rascunho"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
