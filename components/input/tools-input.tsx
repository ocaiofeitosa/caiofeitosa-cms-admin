"use client";

import { X } from "lucide-react";
import React, { useState } from "react";

interface InputProps extends Omit<
  React.ComponentPropsWithoutRef<"input">,
  "value" | "onChange"
> {
  value: string[];
  onChange: (tools: string[]) => void;
  max?: number;
}

export default function ToolsInput({
  value,
  onChange,
  max = 4,
  disabled = false,
  ...props
}: InputProps) {
  const [draft, setDraft] = useState("");

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const tool = draft.trim();
    if (value.some((t) => t.toLowerCase() === tool.toLowerCase())) return;

    if (tool !== "" && tool.length <= 15 && value.length <= max) {
      onChange([...value, tool]);
      setDraft("");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        maxLength={15}
        {...props}
        value={draft}
        disabled={disabled || value.length >= max}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full rounded-full border border-ink/10 bg-paper px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 hover:border-ink/25 focus-visible:border-ink/40 aria-invalid:border-danger/40 disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink/40"
      />
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {value.map((tool) => (
            <li
              key={tool}
              className="inline-flex items-center gap-1 rounded-lg border border-ink/10 bg-ink/4 py-1 pr-1 pl-2.5 text-xs font-medium text-ink/70"
            >
              <span>{tool}</span>
              <button
                type="button"
                aria-label={`Remover ${tool}`}
                disabled={disabled}
                onClick={() => onChange(value.filter((t) => t !== tool))}
                className="inline-flex size-5 cursor-pointer items-center justify-center rounded-md text-ink/45 transition-colors hover:bg-danger-soft hover:text-danger focus-visible:bg-danger-soft focus-visible:text-danger focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                <X aria-hidden className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
