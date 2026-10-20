"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { contact, registeredWith } from "@/data/site";
import { totalCourses } from "@/data/courses";

const stats = [
  { value: "25+", label: "Years of Himalayan lineage" },
  { value: String(totalCourses), label: "Courses offered in Bali" },
  { value: "RYT 500", label: "Yoga Alliance USA certified" },
  { value: "6", label: "Schools across Asia" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const yMain = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const yTop = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const yBottom = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);
  const parallax = (y: MotionValue<string>) => (reduce ? undefined : { y });

  // Transform only: hero copy is visible in the server HTML (no opacity fade before hydration).
  const rise = (d: number) => ({
    initial: reduce ? false : { y: 24 },
    animate: { y: 0 },
    transition: { duration: 0.9, delay: d, ease },
  });

  return (
    <section ref={root} className="relative overflow-hidden bg-teal-night text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[38rem] rounded-full bg-teal/25 blur-[120px]" />
      <div className="container-x relative grid items-center gap-10 pt-10 pb-10 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pt-12 lg:pb-12">
        <div>
          <h1 className="h-display">
            Yoga Teacher Training <span className="text-teal">in Bali</span>
          </h1>
          <motion.p {...rise(0.18)} className="mt-6 max-w-xl text-[1.35rem] leading-snug text-white/80">
            Hatha, Ashtanga Vinyasa and Pranayama, taught to Yoga Alliance standards from beginner to advanced level, in the jungle calm of Ubud.
          </motion.p>
          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap gap-3">
            <a href={contact.apply} className="btn btn-pink">
              Apply Now <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#courses" className="btn btn-ghost-light">
              Explore Courses <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.ul {...rise(0.42)} className="mt-10 flex flex-wrap items-center gap-3" aria-label="Registered with">
            {registeredWith.slice(0, 5).map((b) => (
              <li key={b.src} className="grid size-14 place-items-center rounded-full bg-white p-1.5 shadow-lg shadow-black/20 sm:size-16">
                <Image src={b.src} alt={b.alt} width={64} height={64} className="h-auto w-full rounded-full object-contain" />
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="grid h-[440px] grid-cols-[1.25fr_1fr] grid-rows-2 gap-3 sm:h-[540px] lg:h-[min(72svh,640px)]">
          <motion.div
            initial={reduce ? false : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease }}
            className="relative row-span-2 overflow-hidden rounded-3xl"
          >
            <motion.div style={parallax(yMain)} className="absolute -inset-y-[8%] inset-x-0">
              <Image src="/images/yttc-in-bali-wpys-display-course22.webp" alt="Students flowing through a warrior sequence at an outdoor class in Bali" fill priority sizes="(min-width:1024px) 34vw, 55vw" className="object-cover object-[44%_30%]" />
            </motion.div>
          </motion.div>
          {[
            { src: "/images/yttc-in-bali-wpys-display-course7.webp", alt: "Group meditation on a black-sand beach in Bali", d: 0.15, y: yTop, pos: "object-center" },
            { src: "/images/yttc-in-bali-wpys-display-course2.webp", alt: "Teacher leading a mudra class at World Peace Yoga School Bali", d: 0.28, y: yBottom, pos: "object-[50%_30%]" },
          ].map((p) => (
            <motion.div
              key={p.src}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: p.d, ease }}
              className="relative overflow-hidden rounded-3xl"
            >
              <motion.div style={parallax(p.y)} className="absolute -inset-y-[12%] inset-x-0">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 26vw, 45vw" className={`object-cover ${p.pos}`} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-teal-ink/60">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-3 lg:py-6 ${i % 2 ? "pl-5 lg:pl-8" : "lg:pl-8"} ${i > 0 ? "lg:border-l lg:border-white/10" : "lg:pl-0"} ${i === 1 ? "border-l border-white/10" : ""} ${i === 3 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""}`}>
              <dt className="text-lg leading-tight text-white/75">{s.label}</dt>
              <dd className="order-first text-4xl font-bold whitespace-nowrap text-teal lg:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
