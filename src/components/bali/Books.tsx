import Image from "next/image";
import { Download } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { pdfLabel } from "../a11y/bookMeta";
import { books } from "@/data/content";

export default function Books() {
  return (
    <section className="section bg-teal-mist/60">
      <div className="container-x">
        <Reveal className="mb-8 lg:mb-10">
          <h2 className="h-section text-teal-ink">Recommended <Accent>yoga books</Accent></h2>
          <p className="mt-3 max-w-[60ch] text-xl text-muted">Study guides come with every course. These are for going deeper on your own, free to download.</p>
        </Reveal>
        <ul className="no-scrollbar relative -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {books.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 0.05} className="w-[44vw] max-w-[200px] shrink-0 snap-start md:w-auto md:max-w-none">
              <a href={b.file} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[225/290] overflow-hidden rounded-xl shadow-[0_18px_30px_-16px_rgb(7_42_45/0.55)] ring-1 ring-black/5 transition-transform duration-500 motion-reduce:transition-none group-hover:-translate-y-1.5 group-hover:-rotate-1">
                  <Image src={b.img} alt="" fill sizes="(min-width:1024px) 170px, 200px" className="object-cover" />
                </div>
                <h3 className="mt-3 text-lg leading-tight text-teal-ink">{b.title}</h3>
                <p className="text-base text-muted">{b.author}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-pink-deep tabular-nums">
                  <Download className="size-4" aria-hidden /> {pdfLabel(b.title)}
                </p>
                <span className="sr-only">(PDF, opens in new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
