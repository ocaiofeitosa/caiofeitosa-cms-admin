"use client";

import SidebarCMS from "@/components/layout/sidebar";
import { useAuth } from "@/components/providers/auth-provider";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PanelLayout({ children }: LayoutProps<"/">) {
  const { state } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (state.status === "unauthenticated") router.replace("/login");
  }, [router, state.status]);

  switch (state.status) {
    case "loading":
      return (
        <div>
          <p>Carregando...</p>
        </div>
      );
    case "unauthenticated":
      return null;
    case "authenticated":
      if (state.user.role !== "ADMIN") {
        return (
          <div>
            <p>Acesso negado!</p>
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
