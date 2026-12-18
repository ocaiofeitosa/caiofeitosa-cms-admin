import type { Project, PostProject } from "../types/projects";
import { apiFetch } from "./client";

export async function getProjects(options?: Pick<RequestInit, "signal">) {
  return apiFetch<Project[]>("/projects", options);
}

export async function postProjects({
  title,
  description,
  categoryId,
  thumbnail,
  images,
  platform,
  tools,
}: PostProject) {
  return apiFetch<PostProject>("/projects", {
    method: "POST",
    body: {
      title,
      description,
      categoryId,
      thumbnail,
      images,
      platform,
      tools,
    },
    credentials: "include",
  });
}
