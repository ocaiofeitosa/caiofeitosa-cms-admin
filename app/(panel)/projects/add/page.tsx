"use client";

import Image from "next/image";
import { useState } from "react";
import ToolsInput from "@/components/input/tools-input";
import { ImageFileSchema, type ProjectFormValues } from "@/lib/schema/schema";

type FormValues = Omit<ProjectFormValues, "thumbnail"> & {
  thumbnail: File | null;
};

type FormStatus = {
  error: string | null;
  submitting: boolean;
  fieldErrors: Partial<
    Record<
      | "thumbnail"
      | "title"
      | "description"
      | "categoryId"
      | "platform"
      | "tools"
      | "images",
      string[]
    >
  >;
};

export default function AddProject() {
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

  const [state, setStates] = useState<FormStatus>({
    error: null,
    submitting: false,
    fieldErrors: {},
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    setProject((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
      setStates((prev) => ({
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
    setStates((prev) => ({
      ...prev,
      fieldErrors: { ...prev.fieldErrors, thumbnail: undefined },
    }));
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

    setStates((prev) => ({
      ...prev,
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

  return (
    <section>
      <div>
        <form noValidate className="flex flex-col gap-5">
          <label htmlFor="title">
            Titulo
            <input
              type="text"
              name="title"
              id="title"
              required
              value={project.title}
              onChange={handleChange}
            />
          </label>
          <label htmlFor="description">
            Descricao
            <textarea
              name="description"
              id="description"
              required
              value={project.description}
              onChange={handleChange}
            />
          </label>
          <select
            name="categoryId"
            id="categoryId"
            required
            value={project.categoryId}
            onChange={handleChange}
          >
            <option value="1">Teste</option>
          </select>
          <label htmlFor="thumbnail">
            Imagem destaque
            <input
              type="file"
              id="thumbnail"
              required
              max={1}
              onChange={handleThumbnail}
            />
          </label>
          <fieldset>
            <label htmlFor="published">
              <input
                type="radio"
                name="published"
                id="published"
                value={"true"}
                checked={project.published}
                onChange={handlePublishedChange}
              />
              Publicar
            </label>
            <label htmlFor="draft">
              <input
                type="radio"
                name="published"
                id="draft"
                value={"false"}
                checked={!project.published}
                onChange={handlePublishedChange}
              />
              Manter como rascunho
            </label>
          </fieldset>
          <label htmlFor="images">
            Imagens adicionais
            <input
              type="file"
              id="images"
              required
              max={5}
              multiple
              onChange={handleImages}
            />
          </label>
          <label htmlFor="platform">
            Plataforma
            <input
              type="text"
              name="platform"
              id="platform"
              required
              value={project.platform}
              onChange={handleChange}
            />
          </label>
          <label htmlFor="tools">Ferramentas</label>
          <ToolsInput
            id="tools"
            onChange={(tools) => setProject((prev) => ({ ...prev, tools }))}
            value={project.tools}
          />
        </form>
      </div>
      <div aria-label="project-preview">
        {project.images.length > 0 && (
          <ul>
            {project.images.map((image, index) => (
              <li key={index}>
                <Image src={image.webkitRelativePath} alt={image.name} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
