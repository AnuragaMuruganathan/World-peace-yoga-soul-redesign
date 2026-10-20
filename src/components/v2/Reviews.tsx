"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import { reviewPlatforms, reviews } from "@/data/content";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const go = (d: number) => setI((n) => (n + d + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 7000);
    return () => clearInterval(t);
  }, [paused, reduce]);

  const r = reviews[i];

  return (
    <section className="bg-sand py-14 lg:py-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)}>
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="flex flex-col">
          <h2 className="h-section text-teal-ink">
            Words from our <span className="text-teal">graduates</span>
          </h2>
          <div className="mt-6 flex items-center gap-2 text-pink-deep" role="img" aria-label="Rated 5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-6 fill-current" aria-hidden />)}
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-px border border-teal-ink/15 bg-teal-ink/15 lg:mt-auto" aria-label="Reviewed on">
            {reviewPlatforms.map((p) => (
              <li key={p.name} className="grid place-items-center bg-white p-4">
                <Image src={p.img} alt={p.name} width={120} height={48} className="h-9 w-auto object-contain" />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col border-t-[3px] border-teal-ink pt-8" role="region" aria-roledescription="carousel" aria-label="Student reviews">
          <div className="grid flex-1 items-start" aria-live={paused ? "polite" : "off"}>
            {/* Invisible copies of every quote share one grid cell, reserving the height of the longest one so the layout never jumps. */}
            {reviews.map((g) => (
              <div key={g.name} aria-hidden className="invisible col-start-1 row-start-1">
                <p className="text-[clamp(1.7rem,3vw,2.7rem)] font-medium leading-[1.1]">&ldquo;{g.text}&rdquo;</p>
                <div className="mt-8 h-16" />
              </div>
            ))}
            <AnimatePresence mode="wait">
              <motion.figure className="col-start-1 row-start-1" key={i} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }} aria-roledescription="slide" aria-label={`${i + 1} of ${reviews.length}`}>
                <blockquote className="text-[clamp(1.7rem,3vw,2.7rem)] font-medium leading-[1.1] text-teal-ink">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="relative size-16 overflow-hidden rounded-full">
                    <Image src={r.img} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-2xl font-bold uppercase text-teal-ink">{r.name}</span>
                    <span className="block text-lg text-muted">{r.from}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-teal-ink/15 pt-5">
            <p className="text-2xl font-bold text-teal-ink">
              {String(i + 1).padStart(2, "0")} <span className="text-muted">/ {String(reviews.length).padStart(2, "0")}</span>
            </p>
            <div className="flex">
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label="Pause automatic rotation" aria-pressed={paused} className="grid size-12 place-items-center border border-teal-ink text-teal-ink hover:bg-teal-ink hover:text-white">
                {paused ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}
              </button>
              <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="-ml-px grid size-12 place-items-center border border-teal-ink text-teal-ink hover:bg-teal-ink hover:text-white">
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next review" className="-ml-px grid size-12 place-items-center border border-teal-ink bg-teal-ink text-white hover:bg-teal-night">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
