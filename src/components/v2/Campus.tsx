"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import Lightbox from "../Lightbox";
import Reveal from "../Reveal";
import { accommodation } from "@/data/content";

export default function Campus() {
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="bg-white py-14 lg:py-20">
      <Reveal className="container-x mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="h-section max-w-2xl text-teal-ink">
          Your home at <span className="text-teal">Bisma Sari</span>
        </h2>
        <div className="flex items-center gap-4">
          <p className="hidden max-w-xs text-lg text-muted md:block">Rooms framed by palm trees, forest and Ubud calm.</p>
          <div className="flex">
            <button type="button" aria-label="Previous photos" onClick={() => scroll(-1)} className="grid size-12 place-items-center border border-teal-ink text-teal-ink transition-colors hover:bg-teal-ink hover:text-white">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next photos" onClick={() => scroll(1)} className="-ml-px grid size-12 place-items-center border border-teal-ink text-teal-ink transition-colors hover:bg-teal-ink hover:text-white">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </Reveal>

      <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-1 overflow-x-auto px-4 scroll-px-4 md:px-8 md:scroll-px-8 lg:px-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))]" aria-label="Campus photos">
        {accommodation.map((p, i) => (
          <li key={p.src} className={`relative shrink-0 snap-start ${i % 3 === 0 ? "w-[82vw] sm:w-[520px]" : "w-[64vw] sm:w-[360px]"}`}>
            <button type="button" onClick={() => setOpen(i)} className="group relative block h-[300px] w-full overflow-hidden sm:h-[420px]" aria-label={`Open photo ${i + 1} of ${accommodation.length}`}>
              <Image src={p.src} alt={p.alt} fill sizes={i % 3 === 0 ? "(min-width:640px) 520px, 82vw" : "(min-width:640px) 360px, 64vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute right-3 bottom-3 grid size-10 place-items-center bg-white/90 text-teal-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-5" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={accommodation} index={open} onChange={setOpen} />
    </section>
  );
}
