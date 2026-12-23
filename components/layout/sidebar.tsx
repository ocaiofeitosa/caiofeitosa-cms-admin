"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, LogOut } from "lucide-react";
import { NAV_LINK, type NavLinksProps } from "@/lib/nav-links";
import Logo from "@/public/logo-cf-espiral.svg";
import { useAuth } from "../providers/auth-provider";

function NavGroup({
  item,
  pathname,
}: {
  item: NavLinksProps;
  pathname: string;
}) {
  const inGroup =
    pathname === item.href || pathname.startsWith(`${item.href}/`);
  const [open, setOpen] = useState(inGroup);
  const Icon = item.icon;

  return (
    <li className="border-b border-dashed border-ink/15 pb-2">
      <div
        className={`flex items-center rounded-2xl transition-colors ${
          inGroup ? "bg-ink/[0.07]" : "hover:bg-ink/5"
        }`}
      >
        <Link
          href={item.href}
          className="flex flex-1 items-center gap-3 px-3 py-2.5 text-sm font-semibold text-ink"
        >
          <Icon size={18} strokeWidth={1.75} />
          {item.label}
        </Link>
        <button
          type="button"
          aria-label={open ? "Recolher submenu" : "Expandir submenu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mr-2 grid size-7 place-items-center rounded-lg text-ink/70 hover:text-ink"
        >
          <ChevronDown
            size={16}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {open && (
        <ul className="relative ml-5.25 mt-1">
          {item.children.map((child, i) => {
            const active = pathname === child.href;
            const last = i === item.children.length - 1;
            return (
              <li key={child.href} className="relative pl-6">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-5.5 w-5 rounded-bl-xl border-b border-l border-ink/20"
                />
                {!last && (
                  <span
                    aria-hidden
                    className="absolute left-0 top-5.5 bottom-0 border-l border-ink/20"
                  />
                )}
                <Link
                  href={child.href}
                  className={`block rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-ink/[0.07] text-ink"
                      : "text-ink/45 hover:text-ink"
                  }`}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

export default function SidebarCMS() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col justify-between bg-surface font-display p-4 rounded-r-3xl">
      <div>
        <Link
          href="/"
          className="block border-b border-dashed border-ink/15 px-2 pb-4"
        >
          <Image
            src={Logo}
            alt="Logomarca Caio Feitosa"
            width={100}
            height={100}
          />
        </Link>
        <nav aria-label="Menu de navegação" className="mt-4">
          <ul className="flex flex-col gap-2">
            {NAV_LINK.map((item) => (
              <NavGroup key={item.href} item={item} pathname={pathname} />
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-dashed border-ink/15 pt-3">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink/[0.07] cursor-pointer"
          onClick={logout}
        >
          <LogOut size={18} strokeWidth={1.75} className="shrink-0" />
          <span className="leading-none">Logout</span>
        </button>
      </div>
    </aside>
  );
}
