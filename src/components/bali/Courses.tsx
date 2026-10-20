"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { courseGroups, type CourseCard } from "@/data/courses";
import { href } from "@/data/site";
import { Accent } from "../ui";
import Reveal from "../Reveal";
import { useRovingTabs } from "@/hooks/useRovingTabs";

function Card({ c, featured, index }: { c: CourseCard; featured: boolean; index: number }) {
  const url = href(c.page);
  const reduce = useReducedMotion();
  const inner = (
    <>
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] md:aspect-auto md:h-full md:min-h-[300px]" : "aspect-[4/3]"}`}>
        <Image src={c.img} alt={c.title} fill sizes={featured ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw"} className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-sm font-bold uppercase tracking-wider text-teal-deep">{c.level}</span>
      </div>
      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <h3 className={`uppercase text-teal-ink transition-colors group-hover:text-teal-deep ${featured ? "text-3xl lg:text-4xl" : "text-2xl"}`}>{c.title}</h3>
        <p className="mt-2 flex-1 text-lg text-muted">{c.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-pink-deep">
          Course Details <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </>
  );
  const cls = `group flex h-full overflow-hidden rounded-3xl bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgb(7_42_45/0.45)] ${featured ? "flex-col md:grid md:grid-cols-[1.2fr_1fr]" : "flex-col"}`;
  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={featured ? "md:col-span-2" : ""}
    >
      {url.startsWith("/") ? <Link href={url} className={cls}>{inner}</Link> : <a href={url} className={cls}>{inner}</a>}
    </motion.li>
  );
}

const keys = courseGroups.map((g) => g.key);
const tabId = (k: string) => `course-tab-${k}`;

export default function Courses() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(courseGroups[0].key);
  const tabs = useRovingTabs(keys, active, setActive);
  const group = courseGroups.find((g) => g.key === active)!;
  const n = group.courses.length;
  const cols = n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section id="courses" className="section scroll-mt-20 bg-white">
      <div className="container-x">
        <Reveal className="mb-8 lg:mb-10">
          <h2 className="h-section text-teal-ink">Yoga teacher training <Accent>courses in Bali</Accent></h2>
          <p className="mt-3 max-w-[60ch] text-xl text-muted">From 5-day short courses to two-month immersions, all certified by Yoga Alliance.</p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Course categories"
          onKeyDown={tabs.onKeyDown}
          className="no-scrollbar relative -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] md:mx-0 md:flex-wrap md:px-0 md:[mask-image:none]"
        >
          {courseGroups.map((g) => {
            const on = g.key === active;
            return (
              <button
                key={g.key}
                ref={tabs.register(g.key)}
                id={tabId(g.key)}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="course-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(g.key)}
                className={`relative flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-lg font-semibold uppercase tracking-wider transition-colors ${on ? "text-white" : "bg-surface text-teal-ink hover:bg-teal-mist"}`}
              >
                {on && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-teal-deep" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{g.label}</span>
                <span className={`relative grid size-6 place-items-center rounded-full text-sm ${on ? "bg-white/20" : "bg-white text-teal-deep"}`}>
                  {g.courses.length}
                  <span className="sr-only"> courses</span>
                </span>
              </button>
            );
          })}
        </div>

        <div id="course-panel" role="tabpanel" aria-labelledby={tabId(active)}>
          <ul className={`grid gap-4 md:grid-cols-2 ${cols}`}>
            <AnimatePresence mode="popLayout">
              {group.courses.map((c, i) => (
                <Card key={c.page} c={c} index={i} featured={n === 5 && i === 0} />
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </section>
  );
}
