import { AlertCircle } from "lucide-react";

export function errorProps(id: string, errors?: string[]) {
  const invalid = !!errors?.length;
  return {
    "aria-invalid": invalid,
    "aria-describedby": invalid ? `${id}-error` : undefined,
  };
}

export function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors || errors.length === 0) return null;
  return (
    <div
      id={id}
      role="alert"
      className="flex items-start gap-2 rounded-2xl border border-danger/25 bg-danger-soft px-4 py-2.5 text-xs font-medium text-danger"
    >
      <AlertCircle size={14} strokeWidth={1.75} className="mt-px shrink-0" />
      <div className="flex flex-col gap-0.5">
        {errors.map((message, index) => (
          <span key={`${index}-${message}`}>{message}</span>
        ))}
      </div>
    </div>
  );
}
