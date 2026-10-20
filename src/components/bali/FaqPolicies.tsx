import { CheckCircle2 } from "lucide-react";
import Accordion from "../Accordion";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { faqs, policies } from "@/data/content";

export default function FaqPolicies() {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        <Reveal className="rounded-3xl bg-surface p-6 ring-1 ring-line lg:p-9">
          <h2 className="h-section mb-4 text-teal-ink">
            Frequently asked <Accent>questions</Accent>
          </h2>
          <Accordion items={faqs.map((f) => ({ title: f.q, content: f.a }))} />
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl bg-teal-night p-6 text-white lg:p-9">
          <h2 className="h-section mb-4">
            Rules & <span className="text-teal">refund policy</span>
          </h2>
          <Accordion
            tone="dark"
            items={policies.map((p) => ({
              title: p.title,
              content: (
                <ul className="space-y-2">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-teal-light" aria-hidden /> {it}
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </Reveal>
      </div>
    </section>
  );
}
