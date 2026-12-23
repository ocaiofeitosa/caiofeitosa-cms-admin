import { Category } from "../types/category";
import { apiFetch } from "./client";

export async function getCategories(options?: Pick<RequestInit, "signal">) {
  return apiFetch<Category[]>("/categories", options);
}
