import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { Category } from "@/lib/types/category";

const LIMIT = 5;

export function TopCategories({ categories }: { categories: Category[] }) {
  const top = [...categories]
    .sort((a, b) => b._count.projects - a._count.projects)
    .slice(0, LIMIT);

  return (
    <Card
      title="Principais categorias"
      action={
        <Link
          href="/categories"
          className="rounded-md text-xs font-medium text-ink/55 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Ver todas
        </Link>
      }
    >
      {top.length < 1 ? (
        <p className="py-6 text-center text-sm text-ink/55">
          Nenhuma categoria cadastrada.
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {top.map(({ id, title, _count }) => (
            <li key={id}>
              <Link
                href={`/categories/${id}`}
                className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors hover:bg-ink/4 focus-visible:outline-2 focus-visible:outline-ink"
              >
                <span className="truncate font-medium">{title}</span>
                <span className="shrink-0 text-xs text-ink/45">
                  {_count.projects}{" "}
                  {_count.projects === 1 ? "projeto" : "projetos"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
