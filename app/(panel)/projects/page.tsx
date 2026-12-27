"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { deleteProject, getProjects } from "@/lib/api/projects";
import type { Project } from "@/lib/types/projects";
import {
  AlertCircle,
  FolderOpen,
  ImageOff,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type ViewState =
  | { status: "loading"; message: string }
  | { status: "done"; projects: Project[] }
  | { status: "error"; error: Error }
  | {
      status: "empty";
      message: string;
    };

export default function Projects() {
  const [state, setState] = useState<ViewState>({
    status: "loading",
    message: "Carregando projetos...",
  });

  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const { state: authState } = useAuth();
  const isViewer =
    authState.status === "authenticated" && authState.user.role === "VIEWER";

  async function handleDelete({ id, title }: Project) {
    if (isViewer || deletingId !== null) return;
    if (
      !window.confirm(
        `Deletar o projeto "${title}"? Essa ação não pode ser desfeita.`,
      )
    )
      return;

    setDeleteError(null);
    setDeletingId(id);
    try {
      await deleteProject(id);

      setState((prev) => {
        if (prev.status !== "done") return prev;

        const projects = prev.projects.filter((project) => project.id !== id);

        if (projects.length < 1) {
          return {
            status: "empty",
            message: "Não há projetos a serem exibidos!",
          };
        }

        return { status: "done", projects };
      });
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "Erro ao deletar o projeto",
      );
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getProjects({
          signal: abortController.signal,
        });
        if (data.length < 1)
          return setState({
            status: "empty",
            message:
              "Busca finalizada! Não há projetos a serem exibidos! Por favor, tente novamente mais tarde.",
          });
        setState({ status: "done", projects: data });
      } catch (e) {
        if (abortController.signal.aborted) return;
        setState({
          status: "error",
          error: e instanceof Error ? e : new Error("Erro inesperado"),
        });
      }
    }
    fetchData();
    return () => abortController.abort();
  }, []);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Projetos</h1>
          <p className="mt-1 text-sm text-ink/45">
            {state.status === "done"
              ? `${state.projects.length} ${state.projects.length === 1 ? "projeto" : "projetos"}`
              : "Gerencie os projetos do portfólio."}
          </p>
        </div>
        <Link
          href="/projects/add"
          className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-5 text-sm font-medium text-paper shadow-[0_6px_16px_-6px_rgba(54,54,54,0.7)] transition hover:bg-ink/90 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <Plus size={16} />
          Novo projeto
        </Link>
      </header>

      {state.status === "loading" && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center gap-3 rounded-[28px] bg-paper px-6 py-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]"
        >
          <Loader2
            size={22}
            strokeWidth={1.75}
            className="animate-spin text-ink/50"
          />
          <p className="text-sm text-ink/55">{state.message}</p>
        </div>
      )}

      {state.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          <AlertCircle
            size={18}
            strokeWidth={1.75}
            className="mt-px shrink-0"
          />
          <span>{state.error.message}</span>
        </div>
      )}

      {deleteError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          <AlertCircle
            size={18}
            strokeWidth={1.75}
            className="mt-px shrink-0"
          />
          <span>{deleteError}</span>
        </div>
      )}

      {state.status === "empty" && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-ink/15 bg-surface px-6 py-16 text-center">
          <span className="grid size-10 place-items-center rounded-full bg-paper text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
            <FolderOpen size={18} strokeWidth={1.75} />
          </span>
          <p className="max-w-sm text-sm text-ink/55">{state.message}</p>
        </div>
      )}

      {state.status === "done" && (
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {state.projects.map((project) => (
            <li key={project.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-paper shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ink">
                <Link
                  href={`/projects/${project.id}`}
                  className="flex flex-1 flex-col outline-none"
                >
                  <div className="relative aspect-16/10 max-h-52 w-full shrink-0 bg-surface">
                    {project.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.thumbnail}
                        alt={`Imagem destaque de ${project.title}`}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover"
                      />
                    ) : (
                      <div className="grid size-full place-items-center text-ink/25">
                        <ImageOff size={28} strokeWidth={1.5} />
                      </div>
                    )}
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-medium text-ink/70 backdrop-blur">
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full ${
                          project.published ? "bg-emerald-500" : "bg-ink/30"
                        }`}
                      />
                      {project.published ? "Publicado" : "Rascunho"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 px-5 pt-5 pb-3">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-lg font-semibold tracking-tight wrap-break-word">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-ink/45">
                        <span className="text-ink/70">
                          {project.category?.title}
                        </span>
                        {project.category?.title && project.platform && (
                          <span aria-hidden>·</span>
                        )}
                        <span>{project.platform}</span>
                      </div>
                    </div>

                    <p className="line-clamp-3 text-sm leading-relaxed text-ink/70">
                      {project.description}
                    </p>

                    {project.tools?.length > 0 && (
                      <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                        {project.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-lg border border-ink/10 bg-ink/4 px-2.5 py-1 text-xs font-medium text-ink/70"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(project)}
                  disabled={isViewer || deletingId !== null}
                  className="mr-5 mb-5 inline-flex cursor-pointer items-center gap-1.5 self-end rounded-full border border-danger/25 px-3.5 py-1.5 text-xs font-medium text-danger transition hover:bg-danger-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:pointer-events-none disabled:opacity-50"
                >
                  {deletingId === project.id ? (
                    <Loader2
                      size={14}
                      strokeWidth={1.75}
                      className="animate-spin"
                    />
                  ) : (
                    <Trash2 size={14} strokeWidth={1.75} />
                  )}
                  {deletingId === project.id ? "Deletando..." : "Deletar"}
                </button>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
