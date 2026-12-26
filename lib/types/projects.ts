import type { ProjectCategory } from "./category";

/** interface de projeto no retorno de "GET" /projects */
export interface Project {
  id: number;
  createdAt: string;
  updatedAt: string;
  categoryId: number;
  published: boolean;
  title: string;
  description: string;
  thumbnail: string;
  images: string[];
  slug: string;
  platform: string;
  tools: string[];
  category: ProjectCategory;
}

/** interface de projeto no método de "POST" /projects */
export interface PostProject {
  title: string;
  description: string;
  categoryId: number;
  thumbnail: string;
  images: string[];
  platform: string;
  tools: string[];
  published: boolean
}
