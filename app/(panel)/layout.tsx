"use client";

import SidebarCMS from "@/components/layout/sidebar";
import { useAuth } from "@/components/providers/auth-provider";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PanelLayout({ children }: LayoutProps<"/">) {
  const { state, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (state.status === "unauthenticated") router.replace("/login");
  }, [router, state.status]);

  switch (state.status) {
    case "loading":
      return (
        <div
          role="status"
          aria-live="polite"
          className="min-h-screen flex flex-col items-center justify-center gap-4 px-4"
        >
          <span
            aria-hidden="true"
            className="size-8 sm:size-10 rounded-full border-2 border-ink/15 border-t-ink animate-spin"
          />
          <p className="text-sm sm:text-base text-ink/70">Carregando...</p>
          <button
            onClick={logout}
            className="mt-2 rounded-full border border-ink/15 bg-paper px-5 py-2 text-sm sm:text-base font-medium text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink cursor-pointer"
          >
            Sair
          </button>
        </div>
      );
    case "unauthenticated":
      return null;
    case "authenticated":
      if (state.user.role !== "ADMIN" && state.user.role !== "VIEWER") {
        return (
          <div
            role="alert"
            className="min-h-screen flex items-center justify-center px-4"
          >
            <div className="w-full max-w-md rounded-2xl bg-paper border border-ink/10 shadow-sm p-6 sm:p-10 text-center">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-ink">
                Acesso negado
              </h1>
              <p className="mt-2 text-sm sm:text-base text-ink/70">
                Você não tem permissão para acessar este painel.
              </p>
            </div>
          </div>
        );
      }
      return (
        <div className="min-h-screen flex">
          <SidebarCMS />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      );
  }
}
