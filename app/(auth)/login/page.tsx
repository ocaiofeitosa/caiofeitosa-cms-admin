"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { ApiError } from "@/lib/api/client";
import { AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

interface FormProps {
  email: string;
  password: string;
  error: string | null;
  submitting: boolean;
}

export default function LoginPage() {
  const { login, state } = useAuth();
  const [formState, setFormState] = useState<FormProps>({
    email: "",
    password: "",
    error: null,
    submitting: false,
  });
  const router = useRouter();

  useEffect(() => {
    if (state.status === "authenticated") router.replace("/");
  }, [router, state.status]);

  async function userLogin(e: React.SubmitEvent) {
    e.preventDefault();
    try {
      setFormState((i) => ({ ...i, error: null, submitting: true }));

      await login(formState.email, formState.password);
    } catch (e) {
      if (e instanceof ApiError) {
        setFormState((i) => ({ ...i, error: e.message }));
      } else {
        setFormState((i) => ({
          ...i,
          error: "Não foi possível entrar. Tente novamente.",
        }));
      }
    } finally {
      setFormState((i) => ({ ...i, submitting: false }));
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10 sm:px-6">
      <section className="w-full max-w-md rounded-[28px] bg-paper p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] sm:p-10">
        <header className="mb-8 border-b border-dashed border-ink/15 pb-6">
          <h1 className="text-2xl font-semibold sm:text-3xl">Bem-vindo</h1>
          <p className="mt-1 text-sm text-ink/45">
            Acesse o painel administrativo para gerenciar seus projetos.
          </p>
        </header>

        <form onSubmit={userLogin} className="flex flex-col gap-4">
          {formState.error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
            >
              <AlertCircle
                size={18}
                strokeWidth={1.75}
                className="mt-px shrink-0"
              />
              <span>{formState.error}</span>
            </div>
          )}

          <label htmlFor="email" className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink/70">E-mail</span>
            <input
              type="email"
              id="email"
              autoComplete="email"
              placeholder="Insira seu e-mail"
              required
              disabled={formState.submitting}
              className="w-full rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45"
              value={formState.email}
              onChange={(e) =>
                setFormState((i) => ({ ...i, email: e.target.value }))
              }
            />
          </label>

          <label htmlFor="password" className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink/70">Senha</span>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              placeholder="Insira sua senha"
              required
              disabled={formState.submitting}
              className="w-full rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45"
              value={formState.password}
              onChange={(e) =>
                setFormState((i) => ({ ...i, password: e.target.value }))
              }
            />
          </label>

          <button
            type="submit"
            disabled={formState.submitting === true}
            aria-busy={formState.submitting}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ink/50"
          >
            {formState.submitting ? (
              <>
                <Loader2
                  size={18}
                  strokeWidth={1.75}
                  className="animate-spin"
                />
                Entrando...
              </>
            ) : (
              "Entrar"
            )}
          </button>
        </form>

        <div className="mt-6 flex flex-col gap-3 border-t border-dashed border-ink/15 pt-6">
          <p className="text-center text-sm text-ink/45">
            Ainda não tem uma conta?
          </p>
          <Link
            href="/register"
            className="flex w-full items-center justify-center rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/25 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Criar conta
          </Link>
        </div>
      </section>
    </main>
  );
}
