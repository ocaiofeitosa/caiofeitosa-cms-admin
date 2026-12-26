"use client";

import { AlertCircle, Loader2, Tags } from "lucide-react";
import { useParams } from "next/navigation";
import { EditCategoryForm } from "@/components/category/edit-category-form";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { useCategories } from "@/lib/hooks/use-categories";

export default function EditCategory() {
  const { id } = useParams<{ id: string }>();
  const categories = useCategories();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";

  const category =
    categories.status === "done"
      ? categories.categories.find((item) => String(item.id) === id)
      : undefined;
  const notFound =
    categories.status === "empty" ||
    (categories.status === "done" && !category);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          Editar categoria
        </h1>
        <p className="mt-1 text-sm text-ink/45">
          Altere os dados e acompanhe o resultado em tempo real.
        </p>
      </header>

      {categories.status === "loading" && (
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
          <p className="text-sm text-ink/55">Carregando categoria...</p>
        </div>
      )}

      {categories.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          <AlertCircle
            size={18}
            strokeWidth={1.75}
            className="mt-px shrink-0"
          />
          <span>{categories.error.message}</span>
        </div>
      )}

      {notFound && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-ink/15 bg-surface px-6 py-16 text-center">
          <span className="grid size-10 place-items-center rounded-full bg-paper text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
            <Tags size={18} strokeWidth={1.75} />
          </span>
          <p className="max-w-sm text-sm text-ink/55">
            Categoria não encontrada.
          </p>
        </div>
      )}

      {category && (
        <EditCategoryForm
          key={category.id}
          id={category.id}
          title={category.title}
        />
      )}
    </section>
  );
}
