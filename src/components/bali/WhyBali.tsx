"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Globe2, Leaf, Sparkles, Trees } from "lucide-react";
import Reveal from "../Reveal";

const reasons = [
  { icon: Trees, title: "Jungle & Rice Paddies", text: "Lush tropics, waterfalls and ocean energy, far from the noise." },
  { icon: Leaf, title: "Yogic Vegetarian Cuisine", text: "Three wholesome meals a day for inner and outer stillness." },
  { icon: Sparkles, title: "Living Spiritual Culture", text: "A welcoming community where transformation flows naturally." },
  { icon: Globe2, title: "Teach Anywhere", text: "A Yoga Alliance–aligned certificate recognised worldwide." },
];

export default function WhyBali() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Gentle drift only, no scale: the 1200px source must not be blown up further.
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section className="bg-surface pb-14 lg:pb-16">
      {/* Banner is capped to the page container (≈1256px) so the 1200×370 source is never stretched far. */}
      <div className="container-x pt-14 lg:pt-16">
        <div ref={ref} className="relative h-[320px] overflow-hidden rounded-3xl md:h-[360px] lg:h-[380px]">
          <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-[5%] inset-x-0">
            <Image src="/images/bali-location-banner.jpg" alt="Pura Ulun Danu Beratan temple on Lake Beratan, Bali" fill sizes="(min-width:1320px) 1256px, 100vw" className="object-cover object-[30%_50%]" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-teal-night/85 via-teal-night/30 to-transparent" />
          <div className="relative flex h-full flex-col justify-end px-6 pb-14 md:px-10 md:pb-16">
            <Reveal>
              <h2 className="h-section max-w-3xl text-white">Why Bali for your yoga teacher training?</h2>
              <p className="mt-3 max-w-2xl text-xl text-white/90">The Island of the Gods: a natural haven for inner work.</p>
            </Reveal>
          </div>
        </div>

        <ul className="relative -mt-6 grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgb(7_42_45/0.35)] ring-1 ring-line md:mx-6 lg:-mt-8 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              className={`group p-4 transition-colors hover:bg-teal-mist/60 sm:p-6 lg:p-7 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <r.icon className="size-7 text-teal-deep transition-transform duration-500 group-hover:-translate-y-1 motion-reduce:transition-none sm:size-9" aria-hidden />
              <h3 className="mt-3 text-xl leading-tight uppercase text-teal-ink sm:mt-4 sm:text-2xl">{r.title}</h3>
              <p className="mt-2 hidden text-lg text-muted sm:block">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
