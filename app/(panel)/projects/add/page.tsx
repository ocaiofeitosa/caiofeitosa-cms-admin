"use client";

import { AlertCircle, ImagePlus, Images, Loader2, X } from "lucide-react";
import React, { useState } from "react";
import ToolsInput from "@/components/input/tools-input";
import {
  ACCEPTED_IMAGE_TYPES,
  ImageFileSchema,
  ProjectFormSchema,
  type ProjectFormValues,
} from "@/lib/schema/projects.schema";
import ImagePreview from "@/components/input/image-preview";
import { useCategories } from "@/lib/hooks/use-categories";
import { errorProps, FieldError } from "@/components/input/field-error";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { ApiError } from "@/lib/api/client";
import z from "zod";
import { uploadFile } from "@/lib/api/uploads";
import { postProjects } from "@/lib/api/projects";
import { useRouter } from "next/navigation";

const FIELD_CLASS =
  "w-full rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 aria-invalid:border-danger/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45";
const LABEL_CLASS = "flex flex-col gap-1.5";
const LABEL_TEXT_CLASS = "text-xs font-medium text-ink/70";
const CARD_CLASS =
  "rounded-[28px] bg-paper shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)]";
const REMOVE_BUTTON_CLASS =
  "absolute top-2 right-2 grid size-7 cursor-pointer place-items-center rounded-full bg-paper/90 text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.12)] backdrop-blur transition-colors hover:bg-danger-soft hover:text-danger focus-visible:bg-danger-soft focus-visible:text-danger focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";
const SEGMENT_CLASS =
  "flex cursor-pointer items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-ink/55 transition-colors hover:text-ink has-checked:bg-ink has-checked:text-paper has-checked:hover:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:text-ink/35 has-disabled:hover:text-ink/35 has-disabled:has-checked:bg-ink/50 has-disabled:has-checked:text-paper";

function Dropzone({
  icon: Icon,
  title,
  hint,
  invalid,
  children,
}: {
  icon: typeof ImagePlus;
  title: string;
  hint: string;
  invalid: boolean;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed bg-surface px-4 py-4 transition-colors hover:border-ink/30 hover:bg-ink/4 has-focus-visible:border-ink/40 has-disabled:pointer-events-none has-disabled:opacity-50 ${
        invalid ? "border-danger/40" : "border-ink/15"
      }`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-ink">{title}</span>
        <span className="text-xs text-ink/45">{hint}</span>
      </span>
      {children}
    </label>
  );
}

type FormValues = Omit<ProjectFormValues, "thumbnail"> & {
  thumbnail: File | null;
};

type FormStatus = {
  error: string | null;
  submitting: boolean;
  fieldErrors: Partial<Record<keyof FormValues, string[]>>;
};

type CreateProjectPayload = {
  title: string;
  description: string;
  categoryId: number;
  platform: string;
  tools: string[];
  published: boolean;
  thumbnail: string;
  images: string[];
};

export default function AddProject() {
  const router = useRouter();

  const [project, setProject] = useState<FormValues>({
    title: "",
    description: "",
    categoryId: "",
    platform: "",
    tools: [],
    published: false,
    thumbnail: null,
    images: [],
  });

  const [formStatus, setFormStatus] = useState<FormStatus>({
    error: null,
    submitting: false,
    fieldErrors: {},
  });

  const categoriesState = useCategories();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";
  const isLocked = isViewer || formStatus.submitting;

  function clearErrors(field: keyof FormValues) {
    setFormStatus((prev) => ({
      ...prev,
      error: null,
      fieldErrors: { ...prev.fieldErrors, [field]: undefined },
    }));
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setProject((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    clearErrors(e.target.name as keyof FormValues);
  }

  function handlePublishedChange(e: React.ChangeEvent<HTMLInputElement>) {
    const published = e.target.value === "true";
    setProject((prev) => ({ ...prev, published }));
  }

  function handleThumbnail(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    const parseThumbnail = ImageFileSchema.safeParse(file);
    if (!parseThumbnail.success) {
      setFormStatus((prev) => ({
        ...prev,
        fieldErrors: {
          ...prev.fieldErrors,
          thumbnail: [
            parseThumbnail.error.issues[0]?.message ?? "Arquivo inválido",
          ],
        },
      }));
      e.target.value = "";
      return;
    }
    const parsedFile = parseThumbnail.data;
    setProject((prev) => ({ ...prev, thumbnail: parsedFile }));
    clearErrors("thumbnail");
    e.target.value = "";
  }

  function handleImages(e: React.ChangeEvent<HTMLInputElement>) {
    const validFiles: File[] = [];
    const errors: string[] = [];

    const arrayFiles = Array.from(e.target.files ?? []);
    if (arrayFiles.length < 1) return;

    for (const file of arrayFiles) {
      const safeParseFile = ImageFileSchema.safeParse(file);
      if (!safeParseFile.success) {
        errors.push(`${file.name}: ${safeParseFile.error.issues[0]?.message}`);
      } else {
        const parsedData = safeParseFile.data;
        validFiles.push(parsedData);
      }
    }

    const newFiles = validFiles.filter(
      (f) =>
        !project.images.some(
          (img) =>
            img.name === f.name &&
            img.size === f.size &&
            img.lastModified === f.lastModified,
        ),
    );
    const mergedFiles = [...project.images, ...newFiles];
    const finalFiles = mergedFiles.slice(0, 5);

    if (mergedFiles.length > 5) {
      errors.push("O limite máximo de imagens é 5");
    }

    setFormStatus((prev) => ({
      ...prev,
      error: null,
      fieldErrors: {
        ...prev.fieldErrors,
        images: errors.length > 0 ? errors : undefined,
      },
    }));

    setProject((prev) => ({
      ...prev,
      images: finalFiles,
    }));

    e.target.value = "";
  }

  function handleRemoveImage(file: File) {
    setProject((prev) => ({
      ...prev,
      images: prev.images.filter((item) => item !== file),
    }));
    clearErrors("images");
  }

  const fieldErrors = formStatus.fieldErrors;
  const category =
    categoriesState.status === "done"
      ? categoriesState.categories.find(
          (c) => String(c.id) === project.categoryId,
        )
      : undefined;

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isLocked) return;

    const parsed = ProjectFormSchema.safeParse(project);
    if (!parsed.success) {
      setFormStatus({
        error: null,
        submitting: false,
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      });
      return;
    }

    setFormStatus({ error: null, submitting: true, fieldErrors: {} });
    try {
      const { thumbnail, images, categoryId, ...data } = parsed.data;
      const [thumbnailUrl, ...imageUrls] = await Promise.all(
        [thumbnail, ...images].map((file) => uploadFile(file)),
      );
      const payload: CreateProjectPayload = {
        ...data,
        categoryId: Number(categoryId),
        thumbnail: thumbnailUrl,
        images: imageUrls,
      };
      await postProjects(payload);
      // Mantém o formulário bloqueado até a navegação terminar, evitando envio duplicado.
      router.replace("/projects");
    } catch (error) {
      setFormStatus({
        error:
          error instanceof ApiError
            ? error.message
            : "Não foi possível cadastrar o projeto. Tente novamente.",
        submitting: false,
        fieldErrors: {},
      });
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Novo projeto</h1>
        <p className="mt-1 text-sm text-ink/45">
          Preencha os dados e acompanhe o resultado em tempo real.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className={`${CARD_CLASS} p-6 sm:p-8`}>
          <form
            noValidate
            className="flex flex-col gap-5"
            onSubmit={handleSubmit}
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

            <div className={LABEL_CLASS}>
              <label htmlFor="title" className={LABEL_TEXT_CLASS}>
                Título
              </label>
              <input
                type="text"
                name="title"
                id="title"
                required
                placeholder="Ex.: Plataforma de agendamentos"
                {...errorProps("title", fieldErrors.title)}
                className={FIELD_CLASS}
                value={project.title}
                maxLength={255}
                disabled={isLocked}
                onChange={handleChange}
              />
              <FieldError id="title-error" errors={fieldErrors.title} />
            </div>

            <div className={LABEL_CLASS}>
              <label htmlFor="description" className={LABEL_TEXT_CLASS}>
                Descrição
              </label>
              <textarea
                name="description"
                id="description"
                required
                rows={5}
                disabled={isLocked}
                placeholder="Conte o que é o projeto, o problema e o resultado"
                {...errorProps("description", fieldErrors.description)}
                className="w-full resize-none rounded-3xl border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 aria-invalid:border-danger/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45"
                value={project.description}
                onChange={handleChange}
              />
              <FieldError
                id="description-error"
                errors={fieldErrors.description}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className={LABEL_CLASS}>
                <label htmlFor="categoryId" className={LABEL_TEXT_CLASS}>
                  Categoria
                </label>
                <select
                  name="categoryId"
                  id="categoryId"
                  required
                  {...errorProps("categoryId", fieldErrors.categoryId)}
                  className={`${FIELD_CLASS} cursor-pointer`}
                  value={project.categoryId}
                  disabled={isLocked || categoriesState.status !== "done"}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    {categoriesState.status === "loading"
                      ? categoriesState.message
                      : categoriesState.status === "empty"
                        ? "Nenhuma categoria disponível"
                        : categoriesState.status === "error"
                          ? "Erro ao carregar categorias"
                          : "Selecione uma categoria"}
                  </option>
                  {categoriesState.status === "done" &&
                    categoriesState.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                </select>
                <FieldError
                  id="categoryId-error"
                  errors={
                    fieldErrors.categoryId ??
                    (categoriesState.status === "error"
                      ? [
                          "Não foi possível carregar as categorias. Recarregue a página.",
                        ]
                      : categoriesState.status === "empty"
                        ? ["Cadastre uma categoria antes de criar um projeto."]
                        : undefined)
                  }
                />
              </div>

              <div className={LABEL_CLASS}>
                <label htmlFor="platform" className={LABEL_TEXT_CLASS}>
                  Plataforma
                </label>
                <input
                  type="text"
                  name="platform"
                  id="platform"
                  required
                  placeholder="Ex.: Web, iOS, Android"
                  {...errorProps("platform", fieldErrors.platform)}
                  className={FIELD_CLASS}
                  value={project.platform}
                  disabled={isLocked}
                  onChange={handleChange}
                />
                <FieldError id="platform-error" errors={fieldErrors.platform} />
              </div>
            </div>

            <div className={LABEL_CLASS}>
              <label htmlFor="tools" className={LABEL_TEXT_CLASS}>
                Ferramentas
              </label>
              <ToolsInput
                id="tools"
                {...errorProps("tools", fieldErrors.tools)}
                placeholder="Digite e pressione Enter"
                onChange={(tools) => {
                  setProject((prev) => ({ ...prev, tools }));
                  clearErrors("tools");
                }}
                disabled={isLocked}
                value={project.tools}
              />
              <FieldError id="tools-error" errors={fieldErrors.tools} />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className={LABEL_TEXT_CLASS}>Imagem destaque</span>
              <Dropzone
                icon={ImagePlus}
                title="Escolher imagem destaque"
                hint="Uma imagem de capa para o projeto"
                invalid={!!fieldErrors.thumbnail?.length}
              >
                <input
                  type="file"
                  id="thumbnail"
                  accept={ACCEPTED_IMAGE_TYPES.join(",")}
                  className="sr-only"
                  {...errorProps("thumbnail", fieldErrors.thumbnail)}
                  onChange={handleThumbnail}
                  disabled={isLocked}
                />
              </Dropzone>
              <FieldError id="thumbnail-error" errors={fieldErrors.thumbnail} />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className={LABEL_TEXT_CLASS}>Imagens adicionais</span>
              <Dropzone
                icon={Images}
                title="Adicionar imagens"
                hint="Até 5 imagens para a galeria"
                invalid={!!fieldErrors.images?.length}
              >
                <input
                  type="file"
                  id="images"
                  accept={ACCEPTED_IMAGE_TYPES.join(",")}
                  multiple
                  className="sr-only"
                  {...errorProps("images", fieldErrors.images)}
                  onChange={handleImages}
                  disabled={isLocked}
                />
              </Dropzone>
              <FieldError id="images-error" errors={fieldErrors.images} />
            </div>

            <fieldset className="flex flex-col">
              <legend className={`${LABEL_TEXT_CLASS} mb-1.5`}>
                Visibilidade
              </legend>
              <div className="grid grid-cols-2 gap-1 rounded-full border border-ink/10 bg-surface p-1">
                <label htmlFor="published" className={SEGMENT_CLASS}>
                  <input
                    type="radio"
                    name="published"
                    id="published"
                    value={"true"}
                    className="sr-only"
                    checked={project.published}
                    disabled={isLocked}
                    onChange={handlePublishedChange}
                  />
                  Publicar
                </label>
                <label htmlFor="draft" className={SEGMENT_CLASS}>
                  <input
                    type="radio"
                    name="published"
                    id="draft"
                    value={"false"}
                    className="sr-only"
                    checked={!project.published}
                    disabled={isLocked}
                    onChange={handlePublishedChange}
                  />
                  Manter como rascunho
                </label>
              </div>
            </fieldset>

            <div className="mt-2 border-t border-dashed border-ink/15 pt-6">
              <button
                type="submit"
                disabled={isLocked}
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
                  "Cadastrar projeto"
                )}
              </button>
            </div>
          </form>
        </div>

        <aside
          aria-label="project-preview"
          className="flex flex-col gap-3 lg:sticky lg:top-8"
        >
          <p className="px-2 text-xs font-medium tracking-wide text-ink/45 uppercase">
            Pré-visualização
          </p>
          <article className={`${CARD_CLASS} overflow-hidden`}>
            <div className="relative aspect-16/10 bg-surface">
              {project.thumbnail !== null ? (
                <>
                  <ImagePreview
                    file={project.thumbnail}
                    alt="Pré-visualização da imagem de destaque"
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remover imagem destaque"
                    disabled={isLocked}
                    className={REMOVE_BUTTON_CLASS}
                    onClick={() =>
                      setProject((prev) => ({ ...prev, thumbnail: null }))
                    }
                  >
                    <X aria-hidden className="size-4" />
                  </button>
                </>
              ) : (
                <div className="grid size-full place-items-center text-ink/25">
                  <ImagePlus size={28} strokeWidth={1.5} />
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

            <div className="flex flex-col gap-4 p-5">
              <div className="flex flex-col gap-1.5">
                <h2
                  className={`text-lg font-semibold tracking-tight wrap-break-word ${
                    project.title ? "text-ink" : "text-ink/25"
                  }`}
                >
                  {project.title || "Título do projeto"}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink/35">
                  <span className={category ? "text-ink/70" : ""}>
                    {category?.title ?? "Categoria"}
                  </span>
                  <span aria-hidden>·</span>
                  <span className={project.platform ? "text-ink/70" : ""}>
                    {project.platform || "Plataforma"}
                  </span>
                </div>
              </div>

              <p
                className={`text-sm leading-relaxed wrap-break-word whitespace-pre-line ${
                  project.description ? "text-ink/70" : "text-ink/25"
                }`}
              >
                {project.description ||
                  "A descrição do projeto aparecerá aqui."}
              </p>

              {project.tools.length > 0 && (
                <ul className="flex flex-wrap gap-2">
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

              {project.images.length > 0 && (
                <div className="flex flex-col gap-2 border-t border-dashed border-ink/15 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink/70">Galeria</span>
                    <span className="text-ink/45">
                      {project.images.length} de 5
                    </span>
                  </div>
                  <ul className="grid grid-cols-3 gap-2">
                    {project.images.map((img) => (
                      <li
                        key={img.name + img.size + img.lastModified}
                        className="relative aspect-square overflow-hidden rounded-2xl bg-surface"
                      >
                        <ImagePreview
                          file={img}
                          alt={`Pré-visualização de ${img.name}`}
                          className="size-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label={`Remover ${img.name}`}
                          disabled={isLocked}
                          className={`${REMOVE_BUTTON_CLASS} top-1.5 right-1.5 size-6`}
                          onClick={() => handleRemoveImage(img)}
                        >
                          <X aria-hidden className="size-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}
