import Reveal from "./Reveal";

/**
 * Section heading. The lead sits directly under the heading, left-aligned, so
 * the eye has one anchor; an optional action is bottom-aligned on the right.
 */
export function SectionHead({
  title,
  lead,
  align = "left",
  tone = "dark",
  className = "",
  action,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  action?: React.ReactNode;
}) {
  const light = tone === "light";
  const leadCls = `text-xl ${light ? "text-white/75" : "text-muted"}`;
  if (align === "center") {
    return (
      <Reveal className={`mx-auto mb-8 flex max-w-3xl flex-col items-center text-center lg:mb-10 ${className}`}>
        <h2 className={`h-section ${light ? "text-white" : "text-teal-ink"}`}>{title}</h2>
        {lead && <p className={`mt-3 ${leadCls}`}>{lead}</p>}
        {action && <div className="mt-5">{action}</div>}
      </Reveal>
    );
  }
  return (
    <Reveal className={`mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10 lg:mb-10 ${className}`}>
      <div className="max-w-3xl">
        <h2 className={`h-section ${light ? "text-white" : "text-teal-ink"}`}>{title}</h2>
        {lead && <p className={`mt-3 max-w-[60ch] ${leadCls}`}>{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

/** Teal accent for a word inside a heading. */
export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-teal">{children}</span>;
}
