"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { teachers } from "@/data/content";
import { href } from "@/data/site";
import { SectionHead, Accent } from "../ui";
import Reveal from "../Reveal";

export default function Teachers() {
  const [active, setActive] = useState(0);
  const link = href("yoga-teachers-in-bali.php");

  return (
    <section className="section bg-teal-night text-white">
      <div className="container-x">
        <SectionHead
          tone="light"
          title={<>Learn from experienced <Accent>yoga masters</Accent></>}
          lead="Nine RYT 500 teachers with 10 to 25+ years of practice each."
          action={<a href={link} className="btn btn-ghost-light shrink-0">Meet All Teachers <ArrowUpRight className="size-4" aria-hidden /></a>}
        />

        {/* Desktop: expanding panels (presentational; the single "Meet All Teachers" link above is the action) */}
        <Reveal className="hidden h-[540px] lg:block">
          <ul className="flex h-full gap-2.5" aria-label="Our teachers">
            {teachers.map((t, i) => {
              const on = i === active;
              return (
                <li
                  key={t.name}
                  onMouseEnter={() => setActive(i)}
                  className={`relative overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${on ? "grow-[5]" : "grow"}`}
                  style={{ flexBasis: 0 }}
                >
                  <Image src={t.img} alt="" fill sizes="32vw" className={`object-cover object-top transition-[transform,filter] duration-700 motion-reduce:transition-none ${on ? "scale-100" : "scale-110 grayscale-[35%]"}`} />
                  <div className={`absolute inset-0 transition-colors duration-500 ${on ? "bg-gradient-to-t from-teal-night/90 via-transparent to-transparent" : "bg-teal-night/45"}`} />
                  <span aria-hidden className={`absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 text-xl font-semibold whitespace-nowrap uppercase tracking-widest [writing-mode:vertical-rl] transition-opacity duration-300 ${on ? "opacity-0" : "opacity-100 delay-200"}`}>
                    {t.name}
                  </span>
                  <div className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 transition-[transform,opacity] duration-500 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100 delay-200" : "translate-y-4 opacity-0"}`}>
                    <div className="min-w-0">
                      <p className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-none font-bold text-balance uppercase">{t.name}</p>
                      <p className="mt-2 text-lg text-white/80">{t.years} years teaching</p>
                    </div>
                    <Image src="/images/ryt-500.png" alt="" width={64} height={64} className="size-16 shrink-0" />
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Mobile & tablet: swipe, with a right-edge fade to hint at more cards */}
        <ul aria-label="Our teachers" className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] md:-mx-8 md:scroll-px-8 md:px-8 lg:hidden">
          {teachers.map((t) => (
            <li key={t.name} className="relative aspect-[4/5] w-[68vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl">
              <Image src={t.img} alt="" fill sizes="(min-width:640px) 300px, 68vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-night/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div className="min-w-0">
                  <p className="text-2xl leading-none font-bold text-balance uppercase">{t.name}</p>
                  <p className="mt-1 text-white/80">{t.years} years</p>
                </div>
                <Image src="/images/ryt-500.png" alt="" width={48} height={48} className="size-12 shrink-0" />
              </div>
            </li>
          ))}
          <li aria-hidden className="w-1 shrink-0" />
        </ul>
      </div>
    </section>
  );
}
