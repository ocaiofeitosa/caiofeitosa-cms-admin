"use client";

import { AlertCircle, Loader2, Tags } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { errorProps, FieldError } from "@/components/input/field-error";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { ApiError } from "@/lib/api/client";
import { PostCategoriesSchema } from "@/lib/schema/categories.schema";
import { postCategories } from "@/lib/api/categories";

const CARD_CLASS =
  "rounded-[28px] bg-paper shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]";

type FormStatus = {
  error: string | null;
  submitting: boolean;
  fieldErrors: { title?: string[] };
};

export default function AddCategory() {
  const [title, setTitle] = useState("");
  const [formStatus, setFormStatus] = useState<FormStatus>({
    error: null,
    submitting: false,
    fieldErrors: {},
  });

  const router = useRouter();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value);
    setFormStatus((prev) => ({ ...prev, error: null, fieldErrors: {} }));
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isViewer || formStatus.submitting) return;

    const parsed = PostCategoriesSchema.safeParse({ title });
    if (!parsed.success) {
      setFormStatus({
        error: null,
        submitting: false,
        fieldErrors: {
          title: parsed.error.issues.map((issue) => issue.message),
        },
      });
      return;
    }

    setFormStatus({ error: null, submitting: true, fieldErrors: {} });
    try {
      await postCategories({ title });
      router.push("/categories");
    } catch (error) {
      setFormStatus({
        error:
          error instanceof ApiError
            ? error.message
            : "Não foi possível inserir uma nova categoria. Tente novamente.",
        submitting: false,
        fieldErrors: {},
      });
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          Nova categoria
        </h1>
        <p className="mt-1 text-sm text-ink/45">
          Preencha os dados e acompanhe o resultado em tempo real.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className={`${CARD_CLASS} p-6 sm:p-8`}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            {formStatus.error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
              >
                <AlertCircle
                  size={18}
                  strokeWidth={1.75}
                  className="mt-px shrink-0"
                />
                <span>{formStatus.error}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="title"
                className="text-xs font-medium text-ink/70"
              >
                Título
              </label>
              <input
                type="text"
                name="title"
                id="title"
                required
                autoFocus
                maxLength={255}
                placeholder="Ex.: Aplicativos mobile"
                {...errorProps("title", formStatus.fieldErrors.title)}
                className="w-full rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 aria-invalid:border-danger/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45"
                value={title}
                onChange={handleChange}
                disabled={formStatus.submitting || isViewer}
              />
              <FieldError
                id="title-error"
                errors={formStatus.fieldErrors.title}
              />
            </div>

            <div className="mt-2 border-t border-dashed border-ink/15 pt-6">
              <button
                type="submit"
                disabled={formStatus.submitting || isViewer}
                aria-busy={formStatus.submitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ink/50"
              >
                {formStatus.submitting ? (
                  <>
                    <Loader2
                      size={18}
                      strokeWidth={1.75}
                      className="animate-spin"
                    />
                    Salvando...
                  </>
                ) : (
                  "Cadastrar categoria"
                )}
              </button>
            </div>
          </form>
        </div>

        <aside
          aria-label="Pré-visualização da categoria"
          className="flex flex-col gap-3 lg:sticky lg:top-8"
        >
          <p className="px-2 text-xs font-medium tracking-wide text-ink/45 uppercase">
            Pré-visualização
          </p>
          <article className={`${CARD_CLASS} flex flex-col gap-6 p-5`}>
            <span className="grid size-10 place-items-center rounded-full bg-surface text-ink/60">
              <Tags size={18} strokeWidth={1.75} />
            </span>
            <h2
              className={`text-lg font-semibold tracking-tight wrap-break-word ${
                title ? "text-ink" : "text-ink/25"
              }`}
            >
              {title || "Título da categoria"}
            </h2>
          </article>
        </aside>
      </div>
    </section>
  );
}
