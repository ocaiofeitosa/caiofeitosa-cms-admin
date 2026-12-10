// Dados fictícios — substituir pelas requisições à api.caiofeitosa.com.br

export type ProjectStatus = "published" | "draft" | "archived";

export interface RecentProject {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  views: number;
  gradient: string;
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  published: "Publicado",
  draft: "Rascunho",
  archived: "Arquivado",
};

export const OVERVIEW = {
  projects: { value: 48, delta: 12.4 },
  categories: { value: 9, delta: -4.2 },
  newThisMonth: 6,
};

export const RECENT_CATEGORIES = [
  { id: "1", name: "Branding" },
  { id: "2", name: "UI/UX" },
  { id: "3", name: "Web" },
  { id: "4", name: "Motion" },
  { id: "5", name: "Mobile" },
];

export const RECENT_PROJECTS: RecentProject[] = [
  {
    id: "1",
    title: "Identidade Visual Aurora",
    category: "Branding",
    status: "published",
    views: 3250,
    gradient: "from-emerald-300 to-lime-200",
  },
  {
    id: "2",
    title: "App de Finanças Pulse",
    category: "UI/UX",
    status: "published",
    views: 2890,
    gradient: "from-orange-400 to-sky-500",
  },
  {
    id: "3",
    title: "Landing Page Orbita",
    category: "Web",
    status: "draft",
    views: 0,
    gradient: "from-zinc-400 to-orange-300",
  },
  {
    id: "4",
    title: "Campanha Motion Sol",
    category: "Motion",
    status: "published",
    views: 1740,
    gradient: "from-amber-300 to-rose-400",
  },
  {
    id: "5",
    title: "Dashboard Atlas",
    category: "UI/UX",
    status: "archived",
    views: 960,
    gradient: "from-fuchsia-400 to-indigo-500",
  },
];

export const VIEWS_SERIES = [
  { label: "Seg", value: 620 },
  { label: "Ter", value: 840 },
  { label: "Qua", value: 480 },
  { label: "Qui", value: 1280 },
  { label: "Sex", value: 760 },
  { label: "Sáb", value: 410 },
  { label: "Dom", value: 930 },
];

export const ACTIVITY = [
  {
    id: "1",
    who: "Você",
    action: "publicou",
    target: "Identidade Visual Aurora",
    time: "09:00 AM",
  },
  {
    id: "2",
    who: "Você",
    action: "criou a categoria",
    target: "Motion",
    time: "Ontem",
  },
  {
    id: "3",
    who: "Você",
    action: "arquivou",
    target: "Dashboard Atlas",
    time: "Ontem",
  },
  {
    id: "4",
    who: "Você",
    action: "editou",
    target: "Landing Page Orbita",
    time: "Há 2 dias",
  },
];
