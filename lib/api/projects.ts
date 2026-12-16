import type { Project } from "../types/projects";
import { apiFetch } from "./client";

export async function getProjects(options?: Pick<RequestInit, "signal">) {
  return apiFetch<Project[]>("/projects", options);
}
