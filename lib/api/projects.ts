import type { Project, PostProject } from "../types/projects";
import { apiFetch } from "./client";

export async function getProjects(options?: Pick<RequestInit, "signal">) {
  return apiFetch<Project[]>("/admin/projects", options);
}

export async function postProjects({
  title,
  description,
  categoryId,
  thumbnail,
  images,
  platform,
  tools,
  published,
}: PostProject) {
  return apiFetch<Project>("/projects", {
    method: "POST",
    body: {
      title,
      description,
      categoryId,
      thumbnail,
      images,
      platform,
      tools,
      published,
    },
    credentials: "include",
  });
}

export async function getProject(
  id: number,
  options?: Pick<RequestInit, "signal">,
) {
  return apiFetch<Project>(`/admin/projects/${id}`, options);
}

export async function patchProject(
  id: number,
  {
    title,
    description,
    categoryId,
    thumbnail,
    images,
    platform,
    tools,
    published,
  }: PostProject,
) {
  return apiFetch<Project>(`/projects/${id}`, {
    method: "PATCH",
    body: {
      title,
      description,
      categoryId,
      thumbnail,
      images,
      platform,
      tools,
      published,
    },
    credentials: "include",
  });
}

export async function deleteProject(id: number) {
  return apiFetch(`/projects/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}
