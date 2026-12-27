import { Category, PostCategory } from "../types/category";
import { apiFetch } from "./client";

export async function getCategories(options?: Pick<RequestInit, "signal">) {
  return apiFetch<Category[]>("/admin/categories", options);
}

export async function postCategories({ title }: PostCategory) {
  return apiFetch("/categories", {
    method: "POST",
    body: { title },
    credentials: "include",
  });
}

export async function patchCategories(id: number, title: string) {
  return apiFetch(`/categories/${id}`, {
    method: "PATCH",
    body: {
      title,
    },
    credentials: "include",
  });
}

export async function deleteCategory(id: number) {
  return apiFetch(`/categories/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}
