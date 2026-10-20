"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, Award, CalendarDays, Clock, Layers } from "lucide-react";
import type { CoursePage } from "@/data/coursePages";
import { contact } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CourseHero({ c, from }: { c: CoursePage; from?: string }) {
  const reduce = useReducedMotion();
  // Transform-only entrance: hero copy is fully visible in the server HTML (no opacity 0), so LCP is not delayed.
  const rise = (d: number) => ({
    initial: reduce ? false : { y: 18 },
    animate: { y: 0 },
    transition: { duration: 0.8, delay: d, ease },
  });
  const facts = [
    { icon: Clock, label: "Duration", value: c.duration },
    { icon: Layers, label: "Style", value: c.style },
    { icon: CalendarDays, label: "Level", value: c.level },
    { icon: Award, label: "Certificate", value: c.certification.split("·")[0].trim() },
  ];

  return (
    <section className="relative overflow-hidden bg-teal-night text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-teal/25 blur-[120px]" />
      <div className="container-x relative grid items-stretch gap-8 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-12">
        <div className="flex flex-col justify-center">
          <motion.nav {...rise(0)} aria-label="Breadcrumb" className="mb-5 text-base text-white/70">
            <Link href="/" className="hover:text-white">Bali</Link> <span aria-hidden>/</span> <span className="text-white/85">{c.hours} Hour {c.style}</span>
          </motion.nav>
          <motion.h1 {...rise(0.06)} className="text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.92] font-extrabold uppercase">
            {c.hours} Hour {c.style} <span className="text-teal">Yoga TTC in Bali</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-xl text-[1.35rem] leading-snug text-white/80">{c.tagline}</motion.p>
          <motion.div {...rise(0.26)} className="mt-7 flex flex-wrap items-center gap-3">
            <a href={contact.apply} className="btn btn-pink">Apply Now <ArrowRight className="size-4" aria-hidden /></a>
            <a href="#dates" className="btn btn-ghost-light">Dates & Fees <ArrowDown className="size-4" aria-hidden /></a>
            {from && (
              <p className="ml-1 text-lg text-white/70">
                from <span className="text-3xl font-bold text-white">{from}</span>
              </p>
            )}
          </motion.div>
          <motion.dl {...rise(0.36)} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-teal-night/80 p-4">
                <dt className="flex items-center gap-1.5 text-sm uppercase tracking-widest text-teal-mist/80">
                  <f.icon className="size-4 text-teal" aria-hidden /> {f.label}
                </dt>
                <dd className="mt-1 text-lg leading-tight font-semibold">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div
          initial={reduce ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease }}
          className="relative min-h-[340px] overflow-hidden rounded-3xl lg:min-h-[560px]"
        >
          <Image src={c.heroImage} alt={c.title} fill priority sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/90 p-3 text-ink backdrop-blur">
            <Image src="/images/yoga-alliance.png" alt="Yoga Alliance" width={48} height={48} className="size-12" />
            <p className="text-lg leading-tight">{c.certification}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
