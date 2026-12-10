import { Card } from "@/components/ui/card";
import { ACTIVITY } from "@/lib/mock-data";

export function ActivityCard() {
  return (
    <Card title="Atividade recente" className="relative overflow-hidden">
      <ul className="flex flex-col gap-4">
        {ACTIVITY.map((a, i) => (
          <li
            key={a.id}
            className="flex gap-3"
            style={{ opacity: 1 - i * 0.2 }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold text-paper">
              CF
            </span>
            <div className="min-w-0">
              <p className="text-sm">
                <span className="font-medium">{a.who}</span>{" "}
                <span className="text-ink/50">{a.action}</span>{" "}
                <span className="font-medium">{a.target}</span>
              </p>
              <p className="text-xs text-ink/40">{a.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
