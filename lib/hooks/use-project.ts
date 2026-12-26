import { useEffect, useState } from "react";
import type { Project } from "@/lib/types/projects";
import { getProject } from "@/lib/api/projects";
import { ApiError } from "@/lib/api/client";

export type ProjectState =
  | { status: "loading"; message: string }
  | { status: "done"; project: Project }
  | { status: "error"; error: Error }
  | {
      status: "notFound";
    };

export function useProject(id: number) {
  const [state, setState] = useState<ProjectState>({
    status: "loading",
    message: "Carregando projeto...",
  });

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getProject(id, {
          signal: abortController.signal,
        });
        setState({ status: "done", project: data });
      } catch (e) {
        if (abortController.signal.aborted) return;
        if (e instanceof ApiError && e.status === 404) {
          return setState({ status: "notFound" });
        }
        setState({
          status: "error",
          error: e instanceof Error ? e : new Error("Erro inesperado"),
        });
      }
    }
    fetchData();
    return () => abortController.abort();
  }, [id]);

  return state;
}
