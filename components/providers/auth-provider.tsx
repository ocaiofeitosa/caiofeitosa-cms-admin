"use client";
import { ApiError, apiFetch } from "@/lib/api/client";
import type { User } from "@/lib/types/auth";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type AuthContextValue = {
  state: AuthState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
};

type AuthState =
  | { status: "loading" }
  | { status: "authenticated"; user: User }
  | { status: "unauthenticated" };

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    status: "loading",
  });

  useEffect(() => {
    const abortController = new AbortController();
    const getUser = async () => {
      try {
        const data = await apiFetch<User>("/me", {
          skipUnauthorizedHandler: true,
          signal: abortController.signal,
        });

        setState({
          status: "authenticated",
          user: data,
        });
      } catch (error) {
        if (abortController.signal.aborted) return;
        setState({ status: "unauthenticated" });
        if (!(error instanceof ApiError && error.status === 401))
          console.log(error);
      }
    };
    getUser();
    return () => abortController.abort();
  }, []);

  async function login(email: string, password: string) {
    await apiFetch("/login", {
      method: "POST",
      body: {
        email,
        password,
      },
      skipUnauthorizedHandler: true,
    });
    const me = await apiFetch<User>("/me", {
      skipUnauthorizedHandler: true,
    });
    setState({ status: "authenticated", user: me });
  }

  async function register(name: string, email: string, password: string) {
    await apiFetch("/register", {
      method: "POST",
      body: {
        name,
        email,
        password,
      },
    });
    await login(email, password);
  }

  async function logout() {
    await apiFetch("/logout", {
      method: "POST",
    });
    setState({ status: "unauthenticated" });
  }
  return (
    <AuthContext.Provider value={{ state, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return context;
}
