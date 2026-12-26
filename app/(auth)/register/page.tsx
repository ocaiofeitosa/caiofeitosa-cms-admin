"use client";

import { useAuth } from "@/components/providers/auth-provider";
import { ApiError } from "@/lib/api/client";
import { AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { RegisterSchema } from "@/lib/schema/users.schema";
import { z } from "zod";

type UserRegister = {
  name: string;
  email: string;
  password: string;
};
type FormStatus = {
  error: string | null;
  submitting: boolean;
  fieldErrors: Partial<Record<"name" | "email" | "password", string[]>>;
};

const inputClass =
  "w-full rounded-full border border-ink/10 bg-paper px-5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/45 aria-invalid:border-danger/60 aria-invalid:hover:border-danger aria-invalid:focus-visible:border-danger";
const fieldErrorClass = "px-2 text-xs font-medium text-danger";

export default function RegisterPage() {
  const { register, state } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (state.status === "authenticated") router.replace("/");
  }, [router, state.status]);

  const [form, setForm] = useState<UserRegister>({
    name: "",
    email: "",
    password: "",
  });
  const [formStatus, setFormStatus] = useState<FormStatus>({
    error: null,
    submitting: false,
    fieldErrors: {},
  });

  async function userRegister(e: React.SubmitEvent) {
    e.preventDefault();
    try {
      setFormStatus((prev) => ({
        ...prev,
        error: null,
        submitting: true,
        fieldErrors: {},
      }));

      const parsedRegisterSchema = RegisterSchema.safeParse(form);
      if (!parsedRegisterSchema.success) {
        setFormStatus((prev) => ({
          ...prev,
          fieldErrors: z.flattenError(parsedRegisterSchema.error).fieldErrors,
        }));
        return;
      }
      await register(
        parsedRegisterSchema.data.name,
        parsedRegisterSchema.data.email,
        parsedRegisterSchema.data.password,
      );
    } catch (error) {
      if (error instanceof ApiError) {
        setFormStatus((prev) => ({ ...prev, error: error.message }));
      } else {
        setFormStatus((prev) => ({
          ...prev,
          error: "Não foi possível realizar o cadastro. Tente novamente.",
        }));
      }
    } finally {
      setFormStatus((prev) => ({ ...prev, submitting: false }));
    }
  }
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10 sm:px-6">
      <section className="w-full max-w-md rounded-[28px] bg-paper p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] sm:p-10">
        <header className="mb-8 border-b border-dashed border-ink/15 pb-6">
          <h1 className="text-2xl font-semibold sm:text-3xl">Criar conta</h1>
          <p className="mt-1 text-sm text-ink/45">
            Cadastre-se para acessar o painel administrativo.
          </p>
        </header>

        <form
          noValidate
          onSubmit={userRegister}
          className="flex flex-col gap-4"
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

          <label htmlFor="name" className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink/70">Nome</span>
            <input
              type="text"
              id="name"
              placeholder="Digite seu nome"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              disabled={formStatus.submitting}
              required
              autoComplete="name"
              aria-invalid={Boolean(formStatus.fieldErrors.name?.[0])}
              aria-describedby={
                formStatus.fieldErrors.name?.[0] ? "name-error" : undefined
              }
              className={inputClass}
            />
            {formStatus.fieldErrors.name?.[0] && (
              <span id="name-error" className={fieldErrorClass}>
                {formStatus.fieldErrors.name[0]}
              </span>
            )}
          </label>

          <label htmlFor="email" className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink/70">E-mail</span>
            <input
              type="email"
              id="email"
              placeholder="Digite seu e-mail"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              disabled={formStatus.submitting}
              required
              autoComplete="email"
              aria-invalid={Boolean(formStatus.fieldErrors.email?.[0])}
              aria-describedby={
                formStatus.fieldErrors.email?.[0] ? "email-error" : undefined
              }
              className={inputClass}
            />
            {formStatus.fieldErrors.email?.[0] && (
              <span id="email-error" className={fieldErrorClass}>
                {formStatus.fieldErrors.email[0]}
              </span>
            )}
          </label>

          <label htmlFor="password" className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-ink/70">Senha</span>
            <input
              type="password"
              id="password"
              placeholder="Digite sua senha"
              value={form.password}
              required
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
              disabled={formStatus.submitting}
              autoComplete="new-password"
              aria-invalid={Boolean(formStatus.fieldErrors.password?.[0])}
              aria-describedby={
                formStatus.fieldErrors.password?.[0]
                  ? "password-error"
                  : undefined
              }
              className={inputClass}
            />
            {formStatus.fieldErrors.password?.[0] && (
              <span id="password-error" className={fieldErrorClass}>
                {formStatus.fieldErrors.password[0]}
              </span>
            )}
          </label>

          <button
            type="submit"
            disabled={formStatus.submitting}
            aria-busy={formStatus.submitting}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-ink/50"
          >
            {formStatus.submitting ? (
              <>
                <Loader2
                  size={18}
                  strokeWidth={1.75}
                  className="animate-spin"
                />
                Cadastrando...
              </>
            ) : (
              "Cadastrar"
            )}
          </button>
        </form>

        <p className="mt-6 border-t border-dashed border-ink/15 pt-6 text-center text-sm text-ink/45">
          Já possui uma conta?{" "}
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Fazer login
          </Link>
        </p>
      </section>
    </main>
  );
}
