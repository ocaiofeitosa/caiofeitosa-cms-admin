"use client";

import { useRouter } from "next/navigation";
import {
  ProjectForm,
  type ProjectFormInitialValues,
} from "@/components/project/project-form";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { postProjects } from "@/lib/api/projects";
import type { PostProject } from "@/lib/types/projects";

const EMPTY_VALUES: ProjectFormInitialValues = {
  title: "",
  description: "",
  categoryId: "",
  platform: "",
  tools: [],
  published: false,
  thumbnail: null,
  images: [],
};

export default function AddProject() {
  const router = useRouter();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";

  async function handleCreate(payload: PostProject) {
    await postProjects(payload);
    router.replace("/projects");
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

      <ProjectForm
        initialValues={EMPTY_VALUES}
        onSubmit={handleCreate}
        submitLabel="Cadastrar projeto"
      />
    </section>
  );
}
