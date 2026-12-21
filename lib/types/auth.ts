export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export type Role = "ADMIN" | "VIEWER";
