import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import Reveal from "../Reveal";
import { pdfLabel } from "../a11y/bookMeta";
import { books, careers, learnTopics, prerequisites } from "@/data/content";

const cols = [
  { title: "What you'll learn", items: learnTopics, accent: "border-teal-ink" },
  { title: "Who can join", items: prerequisites, accent: "border-teal" },
  { title: "Where it leads", items: careers, accent: "border-pink-deep" },
];

export default function Study() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="container-x">
        <Reveal className="mb-10">
          <h2 className="h-section max-w-2xl text-teal-ink">
            The <span className="text-teal">curriculum</span>
          </h2>
          <p className="mt-3 max-w-[60ch] text-xl text-muted">Built to Yoga Alliance standards, open to beginners.</p>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {cols.map((c, ci) => (
            <Reveal key={c.title} delay={ci * 0.06}>
              <h3 className={`border-b-[3px] pb-3 text-3xl uppercase text-teal-ink ${c.accent}`}>{c.title}</h3>
              <ol>
                {c.items.map((t, i) => (
                  <li key={t} className="flex gap-4 border-b border-teal-ink/15 py-3 text-lg leading-snug">
                    <span className="w-6 shrink-0 font-bold text-pink-deep">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 bg-sand p-6 lg:mt-20 lg:p-10">
          <Reveal className="mb-6">
            <h3 className="text-[clamp(1.9rem,3vw,2.6rem)] font-bold uppercase leading-none text-teal-ink">Free reading list</h3>
            <p className="mt-2 text-lg text-muted">Download the books we study, as PDFs.</p>
          </Reveal>
          <ul className="no-scrollbar relative -mx-6 flex gap-5 overflow-x-auto px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0">
            {books.map((b) => (
              <li key={b.title} className="w-[150px] shrink-0 lg:w-auto">
                <a href={b.file} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="relative block aspect-[2/3] overflow-hidden shadow-[6px_8px_0_0_rgb(11_58_62/0.15)] transition-transform duration-300 motion-reduce:transition-none group-hover:-translate-y-1.5">
                    <Image src={b.img} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                  <span className="mt-3 block text-lg font-bold uppercase leading-tight text-teal-ink group-hover:text-pink-deep">{b.title}</span>
                  <span className="mt-0.5 block text-base text-muted">{b.author}</span>
                  <span className="mt-1.5 flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-pink-deep tabular-nums">
                    <ArrowDownToLine className="size-4" aria-hidden /> {pdfLabel(b.title)}
                  </span>
                  <span className="sr-only">(PDF, opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
