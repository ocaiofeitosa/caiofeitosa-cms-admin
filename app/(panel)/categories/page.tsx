"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { deleteCategory } from "@/lib/api/categories";
import { useCategories } from "@/lib/hooks/use-categories";
import type { Category } from "@/lib/types/category";
import { AlertCircle, Loader2, Plus, Tags, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Categories() {
  const state = useCategories();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const { state: authState } = useAuth();
  const isViewer =
    authState.status === "authenticated" && authState.user.role === "VIEWER";

  async function handleDelete({ id, title }: Category) {
    if (isViewer || deletingId !== null) return;
    if (
      !window.confirm(
        `Deletar a categoria "${title}"? Essa ação não pode ser desfeita.`,
      )
    )
      return;

    setDeleteError(null);
    setDeletingId(id);
    try {
      await deleteCategory(id);
      state.removeCategory(id);
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "Erro ao deletar a categoria",
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Categorias</h1>
          <p className="mt-1 text-sm text-ink/45">
            {state.status === "done"
              ? `${state.categories.length} ${state.categories.length === 1 ? "categoria" : "categorias"}`
              : "Gerencie as categorias dos projetos."}
          </p>
        </div>
        <Link
          href="/categories/add"
          className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-5 text-sm font-medium text-paper shadow-[0_6px_16px_-6px_rgba(54,54,54,0.7)] transition hover:bg-ink/90 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <Plus size={16} />
          Nova categoria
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
                <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-paper shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ink">
                  <Link
                    href={`/categories/${category.id}`}
                    className="flex flex-1 flex-col justify-between gap-6 px-5 pt-5 pb-3 outline-none"
                  >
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
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(category)}
                    disabled={isViewer || deletingId !== null}
                    className="mr-5 mb-5 inline-flex cursor-pointer items-center gap-1.5 self-end rounded-full border border-danger/25 px-3.5 py-1.5 text-xs font-medium text-danger transition hover:bg-danger-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:pointer-events-none disabled:opacity-50"
                  >
                    {deletingId === category.id ? (
                      <Loader2
                        size={14}
                        strokeWidth={1.75}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={14} strokeWidth={1.75} />
                    )}
                    {deletingId === category.id ? "Deletando..." : "Deletar"}
                  </button>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
