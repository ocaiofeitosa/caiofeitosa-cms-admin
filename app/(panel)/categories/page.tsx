"use client";

import { getCategories } from "@/lib/api/categories";
import type { Category } from "@/lib/types/category";
import { AlertCircle, Loader2, Tags } from "lucide-react";
import { useEffect, useState } from "react";

type ViewState =
  | { status: "loading"; message: string }
  | { status: "done"; categories: Category[] }
  | { status: "error"; error: Error }
  | {
      status: "empty";
      message: string;
    };

export default function Categories() {
  const [state, setState] = useState<ViewState>({
    status: "loading",
    message: "Carregando categorias...",
  });

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getCategories({
          signal: abortController.signal,
        });
        if (data.length < 1)
          return setState({
            status: "empty",
            message:
              "Busca finalizada! Não há categorias a serem exibidas! Por favor, tente novamente mais tarde.",
          });
        setState({ status: "done", categories: data });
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
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Categorias</h1>
        <p className="mt-1 text-sm text-ink/45">
          {state.status === "done"
            ? `${state.categories.length} ${state.categories.length === 1 ? "categoria" : "categorias"}`
            : "Gerencie as categorias dos projetos."}
        </p>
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
          <AlertCircle size={18} strokeWidth={1.75} className="mt-px shrink-0" />
          <span>{state.error.message}</span>
        </div>
      )}

      {state.status === "empty" && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-ink/15 bg-surface px-6 py-16 text-center">
          <span className="grid size-10 place-items-center rounded-full bg-paper text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
            <Tags size={18} strokeWidth={1.75} />
          </span>
          <p className="max-w-sm text-sm text-ink/55">{state.message}</p>
        </div>
      )}

      {state.status === "done" && (
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {state.categories.map((category) => {
            const count = category._count.projects;
            return (
              <li key={category.id}>
                <article className="flex h-full flex-col justify-between gap-6 rounded-[28px] bg-paper p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink/60">
                      <Tags size={18} strokeWidth={1.75} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/4 px-2.5 py-1 text-[11px] font-medium text-ink/70">
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full ${
                          count > 0 ? "bg-emerald-500" : "bg-ink/30"
                        }`}
                      />
                      {count} {count === 1 ? "projeto" : "projetos"}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-semibold tracking-tight wrap-break-word">
                      {category.title}
                    </h3>
                    <p className="text-xs text-ink/45 wrap-break-word">
                      /{category.slug}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
