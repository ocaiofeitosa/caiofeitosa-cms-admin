"use client";

import { AlertCircle, FolderOpen, Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import {
  ProjectForm,
  type ProjectFormInitialValues,
} from "@/components/project/project-form";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { patchProject } from "@/lib/api/projects";
import { useProject } from "@/lib/hooks/use-project";
import type { PostProject, Project } from "@/lib/types/projects";

function toInitialValues(project: Project): ProjectFormInitialValues {
  return {
    title: project.title,
    description: project.description,
    // O <select> trabalha com string; a API devolve number.
    categoryId: String(project.categoryId),
    platform: project.platform,
    tools: project.tools,
    published: project.published,
    thumbnail: project.thumbnail || null,
    images: project.images,
  };
}

function ProjectNotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-ink/15 bg-surface px-6 py-16 text-center">
      <span className="grid size-10 place-items-center rounded-full bg-paper text-ink/60 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
        <FolderOpen size={18} strokeWidth={1.75} />
      </span>
      <p className="max-w-sm text-sm text-ink/55">Projeto não encontrado.</p>
    </div>
  );
}

function ProjectEditor({ id }: { id: number }) {
  const router = useRouter();
  const projectState = useProject(id);

  async function handleUpdate(payload: PostProject) {
    await patchProject(id, payload);
    router.replace("/projects");
  }

  switch (projectState.status) {
    case "loading":
      return (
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
          <p className="text-sm text-ink/55">{projectState.message}</p>
        </div>
      );
    case "error":
      return (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
        >
          <AlertCircle
            size={18}
            strokeWidth={1.75}
            className="mt-px shrink-0"
          />
          <span>{projectState.error.message}</span>
        </div>
      );
    case "notFound":
      return <ProjectNotFound />;
    case "done":
      return (
        <ProjectForm
          initialValues={toInitialValues(projectState.project)}
          onSubmit={handleUpdate}
          submitLabel="Salvar alterações"
        />
      );
  }
}

export default function EditProject() {
  const { id } = useParams<{ id: string }>();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";

  const idToNumber = Number(id);
  const isValid = Number.isInteger(idToNumber) && idToNumber > 0;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          Editar projeto
        </h1>
        <p className="mt-1 text-sm text-ink/45">
          Altere os dados e acompanhe o resultado em tempo real.
        </p>
      </header>

      {/* A key reinicia busca e formulário ao trocar de projeto. */}
      {isValid ? (
        <ProjectEditor key={idToNumber} id={idToNumber} />
      ) : (
        <ProjectNotFound />
      )}
    </section>
  );
}
