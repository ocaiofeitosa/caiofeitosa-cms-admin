import { Card } from "@/components/ui/card";
import type { Category } from "@/lib/types/category";
import type { Project } from "@/lib/types/projects";

export function OverviewCard({
  projects,
  categories,
}: {
  projects: Project[];
  categories: Category[];
}) {
  const published = projects.filter((project) => project.published).length;

  const stats = [
    { label: "Projetos", value: projects.length },
    { label: "Publicados", value: published },
    { label: "Rascunhos", value: projects.length - published },
    { label: "Categorias", value: categories.length },
  ];

  return (
    <Card title="Visão geral">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div key={label} className="rounded-2xl bg-surface p-5">
            <dt className="text-sm font-medium text-ink/55">{label}</dt>
            <dd className="mt-2 font-display text-4xl font-medium tracking-tight tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
