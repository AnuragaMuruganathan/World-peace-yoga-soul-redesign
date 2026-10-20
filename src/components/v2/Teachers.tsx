import Image from "next/image";
import Reveal from "../Reveal";
import { gurus, teachers } from "@/data/content";

export default function Teachers() {
  return (
    <section className="bg-teal-ink text-white">
      <div className="container-x py-14 lg:py-20">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-10">
          <h2 className="h-section max-w-2xl">
            Learn from <span className="text-teal">living masters</span>
          </h2>
          <p className="max-w-sm text-xl text-white/70">Senior teachers with 10 to 25+ years of practice.</p>
        </Reveal>

        <ul className="grid grid-cols-2 gap-1 md:grid-cols-3 lg:grid-cols-4">
          {teachers.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 4) * 0.05} className={`group relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[3/4]"}`}>
              <Image src={t.img} alt="" fill sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover object-top grayscale-[60%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-night/95 to-transparent p-4 pt-16">
                <p className={`font-bold uppercase leading-tight ${i === 0 ? "text-3xl lg:text-4xl" : "text-xl lg:text-2xl"}`}>{t.name}</p>
                <p className="text-lg text-teal">{t.years} years teaching</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/10 bg-teal-night py-12 lg:py-16">
        <div className="container-x">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section max-w-2xl">
              An unbroken <span className="text-teal">Himalayan lineage</span>
            </h2>
            <p className="max-w-sm text-xl text-white/70">From the Vedic rishis to our founder.</p>
          </Reveal>
          {/* Mobile & tablet: swipe row with an edge fade. Desktop: wraps to a 4-column grid so nothing is clipped. */}
          <ol className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pt-2 [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-y-10 lg:overflow-visible lg:px-0 lg:pt-0 lg:[mask-image:none]">
          {gurus.map((g, i) => (
            <li key={g.name} className="relative w-[230px] shrink-0 snap-start border-t-2 border-teal/40 pt-6 pr-6 lg:w-auto">
              <span aria-hidden className="absolute -top-[7px] left-0 size-3 rotate-45 bg-pink" />
              <div className="relative size-24 overflow-hidden rounded-full bg-white/10 ring-2 ring-teal/50">
                <Image src={g.img} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <p className="mt-4 text-sm font-bold uppercase tracking-widest text-teal">{String(i + 1).padStart(2, "0")} · {g.era}</p>
              <h3 className="mt-1 text-2xl uppercase">{g.name}</h3>
              <p className="mt-1 text-lg leading-snug text-white/70">{g.note}</p>
            </li>
          ))}
            <li aria-hidden className="w-1 shrink-0 lg:hidden" />
          </ol>
        </div>
      </div>
    </section>
  );
}
