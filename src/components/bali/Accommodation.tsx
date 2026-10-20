"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BedDouble, Expand, Snowflake, Utensils, Wifi } from "lucide-react";
import { accommodation } from "@/data/content";
import Lightbox from "../Lightbox";
import Reveal from "../Reveal";

const features = [
  { icon: Snowflake, label: "Air-conditioned rooms" },
  { icon: BedDouble, label: "Shared room included" },
  { icon: Wifi, label: "Free campus Wi-Fi" },
  { icon: Utensils, label: "Yogic vegetarian meals" },
];

/** Alternating wide / narrow frames give the row rhythm without a pinned scroll. */
const widths = ["w-[82vw] sm:w-[30rem]", "w-[64vw] sm:w-[22rem]", "w-[72vw] sm:w-[26rem]"];

/** Left inset that lines the row up with `.container-x` content at every breakpoint. */
const inset = "px-4 scroll-px-4 md:px-8 md:scroll-px-8 lg:px-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))]";

export default function Accommodation() {
  const track = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (d: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const fade = `${edge.start ? "" : "transparent 0, black 4rem, "}black calc(100% - ${edge.end ? "0px" : "6rem"}), ${edge.end ? "black" : "transparent"} 100%`;

  return (
    <section className="section bg-sand" aria-labelledby="stay-heading">
      <Reveal className="container-x grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-10">
        <div>
          <h2 id="stay-heading" className="h-section text-teal-ink">
            Stay at our <span className="text-teal-deep">Ubud campus</span>
          </h2>
          <p className="mt-3 max-w-xl text-xl text-muted">Comfortable rooms at Bisma Sari, Ubud. Private rooms are available on request for an extra fee.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {features.map((f) => (
              <li key={f.label} className="inline-flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-3 text-lg leading-none whitespace-nowrap text-teal-ink ring-1 ring-line">
                <f.icon className="size-5 shrink-0 text-teal-deep" aria-hidden /> {f.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden gap-2 md:flex md:justify-self-end">
          <button type="button" aria-label="Previous photos" onClick={() => scroll(-1)} disabled={edge.start} className="grid size-11 place-items-center rounded-full bg-white text-teal-ink ring-1 ring-line transition-[background-color,color,opacity] hover:bg-teal-ink hover:text-white disabled:pointer-events-none disabled:opacity-40">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button type="button" aria-label="Next photos" onClick={() => scroll(1)} disabled={edge.end} className="grid size-11 place-items-center rounded-full bg-white text-teal-ink ring-1 ring-line transition-[background-color,color,opacity] hover:bg-teal-ink hover:text-white disabled:pointer-events-none disabled:opacity-40">
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
      </Reveal>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Campus photos"
        className={`no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto lg:mt-10 ${inset}`}
        style={{ maskImage: `linear-gradient(to right, ${fade})`, WebkitMaskImage: `linear-gradient(to right, ${fade})` }}
      >
        {accommodation.map((img, i) => (
          <li key={img.src} className={`shrink-0 snap-start ${widths[i % widths.length]}`}>
            <button
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open photo ${i + 1} of ${accommodation.length}`}
              className="group relative block h-[300px] w-full overflow-hidden rounded-3xl sm:h-[380px] lg:h-[420px]"
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:640px) 30rem, 82vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-white/90 text-teal-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-5" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="container-x mt-5 flex justify-end gap-2 md:hidden">
        <button type="button" aria-label="Previous photos" onClick={() => scroll(-1)} disabled={edge.start} className="grid size-11 place-items-center rounded-full bg-white text-teal-ink ring-1 ring-line transition-opacity disabled:opacity-40">
          <ArrowLeft className="size-5" aria-hidden />
        </button>
        <button type="button" aria-label="Next photos" onClick={() => scroll(1)} disabled={edge.end} className="grid size-11 place-items-center rounded-full bg-white text-teal-ink ring-1 ring-line transition-opacity disabled:opacity-40">
          <ArrowRight className="size-5" aria-hidden />
        </button>
      </div>

      <Lightbox images={accommodation} index={lightbox} onChange={setLightbox} />
    </section>
  );
}
