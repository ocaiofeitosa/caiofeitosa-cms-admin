import { getCategories } from "@/lib/api/categories";
import type { Category } from "@/lib/types/category";
import { useEffect, useState } from "react";

export type CategoriesState =
  | { status: "loading"; message: string }
  | { status: "done"; categories: Category[] }
  | { status: "error"; error: Error }
  | {
      status: "empty";
      message: string;
    };

export function useCategories() {
  const [state, setState] = useState<CategoriesState>({
    status: "loading",
    message: "Carregando categorias...",
  });

  useEffect(() => {
    const abortController = new AbortController();
    async function fetchData() {
      try {
        const data = await getCategories({
          signal: abortController.signal,
        });
        if (data.length < 1)
          return setState({
            status: "empty",
            message:
              "Busca finalizada! Não há categorias a serem exibidas! Por favor, tente novamente mais tarde.",
          });
        setState({ status: "done", categories: data });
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

  function removeCategory(id: number) {
    setState((prev) => {
      if (prev.status !== "done") return prev;

      const categories = prev.categories.filter(
        (category) => category.id !== id,
      );

      if (categories.length < 1) {
        return {
          status: "empty",
          message: "Não há categorias a serem exibidas!",
        };
      }

      return { status: "done", categories };
    });
  }

  return { ...state, removeCategory };
}
