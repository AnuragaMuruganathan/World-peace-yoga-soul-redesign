"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { contact } from "@/data/site";
import { totalCourses } from "@/data/courses";

const stats = [
  { value: "25+", label: "Years of lineage" },
  { value: String(totalCourses), label: "Courses in Bali" },
  { value: "RYT 500", label: "Yoga Alliance USA" },
  { value: "6", label: "Schools in Asia" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: d, ease },
  });

  return (
    <section ref={ref} className="relative isolate flex min-h-[600px] flex-col md:min-h-[calc(100svh-4.5rem)] overflow-hidden bg-teal-night text-white lg:min-h-[calc(100svh-7.5rem)]">
      <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0 -z-10">
        <Image src="/images/yttc-in-bali-wpys-display-course7.webp" alt="Students meditating together on a black-sand beach in Bali" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-night via-teal-night/45 to-teal-night/25" />

      <motion.div style={reduce ? undefined : { y }} className="container-x flex flex-1 flex-col justify-end pt-16 pb-8 lg:pb-10">
        <motion.h1 {...rise(0.05)}>
          <span className="block text-[clamp(1.9rem,4.2vw,3.6rem)] font-semibold uppercase leading-none tracking-wide text-white/90">
            Yoga Teacher Training in
          </span>
          <span className="h-giant -ml-[0.04em] block text-white">Bali</span>
        </motion.h1>

        <div className="mt-6 grid gap-6 border-t border-white/25 pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p {...rise(0.2)} className="max-w-xl text-[1.35rem] leading-snug text-white/85">
            Hatha, Ashtanga Vinyasa and Kundalini, taught to Yoga Alliance standards in the jungle calm of Ubud.
          </motion.p>
          <motion.div {...rise(0.32)} className="flex flex-wrap gap-3">
            <a href={contact.apply} className="btn btn-sq btn-pink">
              Apply Now <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#programmes" className="btn btn-sq bg-white text-teal-ink hover:bg-sand">
              View Programmes <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <dl className="relative grid grid-cols-2 border-t border-white/15 bg-teal-night/70 backdrop-blur-sm lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3 md:px-8 lg:py-5 ${i % 2 ? "border-l border-white/15" : ""} ${i > 1 ? "border-t border-white/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
            <dt className="text-base leading-tight uppercase tracking-wider text-white/70 sm:text-lg">{s.label}</dt>
            <dd className="order-first text-3xl font-bold whitespace-nowrap text-teal lg:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
