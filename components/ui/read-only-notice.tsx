import { Eye } from "lucide-react";

export function ReadOnlyNotice() {
  return (
    <div
      role="status"
      className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-surface px-4 py-3 text-sm text-ink/70"
    >
      <Eye size={18} strokeWidth={1.75} className="shrink-0" />
      <p>
        <span className="font-semibold text-ink">Modo somente leitura.</span> Seu
        perfil não permite criar nem alterar dados.
      </p>
    </div>
  );
}
