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
