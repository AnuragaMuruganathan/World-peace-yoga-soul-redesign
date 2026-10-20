import Image from "next/image";
import Reveal from "../Reveal";
import { SectionHead, Accent } from "../ui";
import { gurus } from "@/data/content";

export default function Lineage() {
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <SectionHead
          title={<>The 5,000-year-old tradition of the <Accent>Himalayan masters</Accent></>}
          lead="Asana, pranayama, mudra, bandha, nadi shodhana and meditation, passed from guru to disciple to you."
        />
        {/* Mobile & tablet: swipeable timeline with an edge fade. Desktop: 4 × 2 timeline grid. */}
        <ol
          aria-label="Lineage of masters, oldest first"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pt-2 pb-2 [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-8 lg:gap-y-10 lg:overflow-visible lg:px-0 lg:pt-0 lg:pb-0 lg:[mask-image:none]"
        >
          {gurus.map((g, i) => (
            <Reveal
              as="li"
              key={g.name}
              delay={(i % 4) * 0.06}
              className="relative w-[72vw] max-w-[17rem] shrink-0 snap-start border-t-2 border-teal/35 pt-6 lg:w-auto lg:max-w-none"
            >
              <span aria-hidden className="absolute -top-[7px] left-0 size-3 rotate-45 bg-pink" />
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="relative size-20 overflow-hidden rounded-full bg-white ring-4 ring-white shadow-[0_14px_30px_-14px_rgb(7_42_45/0.5)]">
                    <Image src={g.img} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <span aria-hidden className="absolute -right-1 -bottom-1 grid size-7 place-items-center rounded-full bg-teal-deep text-base font-bold text-white ring-4 ring-sand">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl leading-none text-balance uppercase text-teal-ink">{g.name}</h3>
                  <p className="mt-1 text-base font-semibold uppercase tracking-wider text-pink-deep">{g.era}</p>
                </div>
              </div>
              <p className="mt-3 text-lg leading-snug text-muted">{g.note}</p>
            </Reveal>
          ))}
          <li aria-hidden className="w-1 shrink-0 lg:hidden" />
        </ol>
      </div>
    </section>
  );
}
