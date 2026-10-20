"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type AccordionItem = { title: string; content: React.ReactNode };

export default function Accordion({
  items,
  defaultOpen = 0,
  tone = "light",
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();
  const dark = tone === "dark";
  return (
    <div className={`divide-y ${dark ? "divide-white/15" : "divide-line"}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                id={`${id}-h${i}`}
                aria-controls={`${id}-p${i}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-4 py-4 text-left text-[1.35rem] font-semibold leading-tight transition-colors ${dark ? "text-white hover:text-teal-mist" : "text-teal-ink hover:text-teal-deep"}`}
              >
                {item.title}
                <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45 bg-pink-deep text-white" : dark ? "bg-white/10 text-white" : "bg-teal-mist text-teal-deep"}`}>
                  <Plus className="size-5" aria-hidden />
                </span>
              </button>
            </h3>
            {/* Panels stay mounted (crawlable); closed ones are collapsed via grid rows and made inert. */}
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-h${i}`}
              inert={!isOpen || undefined}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <div className={`pr-12 pb-5 text-lg ${dark ? "text-white/75" : "text-muted"}`}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
