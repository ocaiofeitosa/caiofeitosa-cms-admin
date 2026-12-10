"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell, ChevronDown, FolderPlus, Plus, Tag } from "lucide-react";

const CREATE_ITEMS = [
  { label: "Novo projeto", href: "/projects/new", icon: FolderPlus },
  { label: "Nova categoria", href: "/categories/new", icon: Tag },
];

export function PageHeader({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="flex items-center justify-between">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        <div ref={ref} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-3 text-sm font-medium text-paper shadow-[0_6px_16px_-6px_rgba(54,54,54,0.7)] transition hover:bg-ink/90 active:scale-[0.97]"
          >
            <Plus size={16} />
            Criar
            <ChevronDown
              size={14}
              className={`opacity-70 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <ul
              role="menu"
              className="absolute right-0 z-20 mt-2 w-52 origin-top-right rounded-2xl border border-ink/10 bg-paper p-1.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.25)]"
            >
              {CREATE_ITEMS.map(({ label, href, icon: Icon }) => (
                <li key={href} role="none">
                  <Link
                    role="menuitem"
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 transition-colors hover:bg-ink/[0.06] hover:text-ink"
                  >
                    <Icon size={16} strokeWidth={1.75} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          aria-label="Notificações"
          className="relative grid size-10 place-items-center rounded-full bg-paper text-ink/70 shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition hover:text-ink"
        >
          <Bell size={17} strokeWidth={1.75} />
          <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-emerald-500 ring-2 ring-paper" />
        </button>

        <div
          aria-label="Caio Feitosa"
          className="grid size-10 place-items-center rounded-full bg-ink text-xs font-semibold text-paper ring-2 ring-paper"
        >
          CF
        </div>
      </div>
    </header>
  );
}
