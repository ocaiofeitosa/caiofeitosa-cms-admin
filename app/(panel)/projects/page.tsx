"use client";

import { getProjects } from "@/lib/api/projects";
import type { Project } from "@/lib/types/projects";
import { useEffect, useState } from "react";

type ViewState =
  | { status: "loading"; message: string }
  | { status: "done"; projects: Project[] }
  | { status: "error"; error: Error }
  | {
      status: "empty";
      message: string;
    };

export default function Projects() {
  const [state, setState] = useState<ViewState>({
    status: "loading",
    message: "Carregando projetos...",
  });

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getProjects({
          signal: abortController.signal,
        });
        if (data.length < 1)
          return setState({
            status: "empty",
            message:
              "Busca finalizada! Não há projetos a serem exibidos! Por favor, tente novamente mais tarde.",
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

  switch (state.status) {
    case "loading":
      return (
        <p className="font-display text-2xl text-black font-bold">
          {state.message}
        </p>
      );
    case "done":
      return (
        <div>
          {state.projects.map((project) => {
            return (
              <div key={project.id}>
                <h3>{project.title}</h3>
              </div>
            );
          })}
        </div>
      );
    case "error":
      return (
        <div>
          <p>{state.error.message}</p>
        </div>
      );
    case "empty":
      return (
        <div>
          <p>{state.message}</p>
        </div>
      );
  }
}
