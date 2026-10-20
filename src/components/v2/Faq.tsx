import Accordion from "../Accordion";
import Reveal from "../Reveal";
import { faqs, policies } from "@/data/content";
import { contact } from "@/data/site";

export default function Faq() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h-section text-teal-ink">
            Questions, <span className="text-teal">answered</span>
          </h2>
          <p className="mt-4 text-xl text-muted">Still unsure? Talk to our team directly.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-sq btn-teal">WhatsApp Us<span className="sr-only"> (opens in new tab)</span></a>
            <a href={`mailto:${contact.email}`} className="btn btn-sq btn-ghost">Email</a>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="border-t-[3px] border-teal-ink">
          <Accordion items={faqs.map((f) => ({ title: f.q, content: f.a }))} />
        </Reveal>
      </div>

      <div className="container-x mt-14 lg:mt-16">
        <ul className="grid gap-px border border-teal-ink/15 bg-teal-ink/15 md:grid-cols-3">
          {policies.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className="bg-sand p-6 lg:p-8">
              <h3 className="text-3xl uppercase text-teal-ink">{p.title}</h3>
              <ul className="mt-4 space-y-2">
                {p.items.map((t) => (
                  <li key={t} className="flex gap-3 text-lg leading-snug text-muted">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-pink-deep" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
