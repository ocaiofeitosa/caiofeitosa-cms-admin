import { getProjects } from "@/lib/api/projects";
import type { Project } from "@/lib/types/projects";
import { useEffect, useState } from "react";

export type ProjectsState =
  | { status: "loading" }
  | { status: "done"; projects: Project[] }
  | { status: "error"; error: Error };

export function useProjects() {
  const [state, setState] = useState<ProjectsState>({ status: "loading" });

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getProjects({
          signal: abortController.signal,
        });
        setState({ status: "done", projects: data });
      } catch (e) {
        if (abortController.signal.aborted) return;
        setState({
          status: "error",
          error: e instanceof Error ? e : new Error("Erro inesperado"),
        });
      }
    }
    fetchData();
    return () => abortController.abort();
  }, []);

  return state;
}
