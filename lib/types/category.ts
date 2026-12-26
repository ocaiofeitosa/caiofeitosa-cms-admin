/** interface da categoria no retorno de "GET" /projects */
export interface ProjectCategory {
  id: number;
  createdAt: string;
  updatedAt: string;
  title: string;
  slug: string;
}

/** interface da categoria no retorno de "GET" /categories */
export interface Category {
  _count: {
    projects: number;
  };
  id: number;
  title: string;
  slug: string;
}

export interface PostCategory {
  title: string;
}
