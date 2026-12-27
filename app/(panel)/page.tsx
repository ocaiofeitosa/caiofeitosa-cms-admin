"use client";

import { AlertCircle, Loader2, Plus } from "lucide-react";
import Link from "next/link";
import { OverviewCard } from "@/components/dashboard/overview-card";
import { RecentProjects } from "@/components/dashboard/recent-projects";
import { TopCategories } from "@/components/dashboard/top-categories";
import { useAuth } from "@/components/providers/auth-provider";
import { ReadOnlyNotice } from "@/components/ui/read-only-notice";
import { useCategories } from "@/lib/hooks/use-categories";
import { useProjects } from "@/lib/hooks/use-projects";

export default function Home() {
  const projects = useProjects();
  const categories = useCategories();
  const { state } = useAuth();
  const isViewer =
    state.status === "authenticated" && state.user.role === "VIEWER";

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      {isViewer && <ReadOnlyNotice />}

      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-ink/45">
            Acompanhe o conteúdo do portfólio.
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

      <DashboardContent projects={projects} categories={categories} />
    </section>
  );
}

function DashboardContent({
  projects,
  categories,
}: {
  projects: ReturnType<typeof useProjects>;
  categories: ReturnType<typeof useCategories>;
}) {
  if (projects.status === "error" || categories.status === "error") {
    const message =
      projects.status === "error"
        ? projects.error.message
        : categories.status === "error" && categories.error.message;

    return (
      <div
        role="alert"
        className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
      >
        <AlertCircle size={18} strokeWidth={1.75} className="mt-px shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  if (projects.status === "loading" || categories.status === "loading") {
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
        <p className="text-sm text-ink/55">Carregando dados...</p>
      </div>
    );
  }

  const categoryList =
    categories.status === "done" ? categories.categories : [];

  return (
    <div className="flex flex-col gap-6">
      <OverviewCard projects={projects.projects} categories={categoryList} />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <RecentProjects projects={projects.projects} />
        <TopCategories categories={categoryList} />
      </div>
    </div>
  );
}
