import { FolderKanban, Tags, type LucideIcon } from "lucide-react";

export interface NavChild {
  label: string;
  href: string;
}

export interface NavLinksProps {
  label: string;
  href: string;
  icon: LucideIcon;
  children: NavChild[];
}

export const NAV_LINK: NavLinksProps[] = [
  {
    label: "Projetos",
    href: "/projects",
    icon: FolderKanban,
    children: [{ label: "Adicionar projeto", href: "/projects/new" }],
  },
  {
    label: "Categorias",
    href: "/categories",
    icon: Tags,
    children: [{ label: "Adicionar categoria", href: "/categories/new" }],
  },
];
