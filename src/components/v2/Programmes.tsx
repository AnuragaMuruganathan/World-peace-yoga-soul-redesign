"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { coursePages } from "@/data/coursePages";
import { courseGroups } from "@/data/courses";
import { href } from "@/data/site";
import Reveal from "../Reveal";
import { useRovingTabs } from "@/hooks/useRovingTabs";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const price = (s?: string) => {
  const n = s?.match(/\d[\d,]*(?:\.\d+)?/)?.[0];
  const v = n ? Number(n.replace(/,/g, "")) : NaN;
  return Number.isFinite(v) ? usd.format(v) : "On request";
};

const keys = courseGroups.map((g) => g.key);
const tabId = (k: string) => `v2-course-tab-${k}`;

function Ladder() {
  const styles = ["Multi-Style", "Kundalini"] as const;
  return (
    <div className="grid gap-px bg-teal-ink/15 ring-1 ring-teal-ink/15">
      {styles.map((style) => (
        <div key={style} className="grid gap-px bg-teal-ink/15 lg:grid-cols-[180px_repeat(4,1fr)]">
          <div className="flex items-center bg-teal-ink px-5 py-4 lg:px-6">
            <h3 className="text-3xl uppercase text-white">{style}</h3>
          </div>
          <ul className="grid grid-cols-2 gap-px bg-teal-ink/15 lg:col-span-4 lg:grid-cols-4">
            {coursePages
              .filter((c) => c.style === style)
              .sort((a, b) => a.hours - b.hours)
              .map((c) => (
                <li key={c.slug} className="bg-white">
                  <Link href={`/${c.slug}`} className="group flex h-full flex-col p-5 transition-colors hover:bg-teal-mist lg:p-6">
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-6xl font-extrabold leading-[0.8] text-teal-ink lg:text-7xl">{c.hours}</span>
                      <ArrowUpRight className="size-6 text-pink-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                    <span className="mt-2 text-lg uppercase tracking-wider text-muted">Hours · {c.duration}</span>
                    <span className="mt-4 flex items-baseline gap-2 border-t border-line pt-3">
                      <span className="text-base uppercase tracking-wider text-muted">From</span>
                      <span className="text-3xl font-bold tabular-nums text-pink-deep">{price(c.fee.shared)}</span>
                    </span>
                    <span className="sr-only">{c.title}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Programmes() {
  const [active, setActive] = useState(courseGroups[0].key);
  const [hover, setHover] = useState(0);
  const group = courseGroups.find((g) => g.key === active)!;
  const preview = group.courses[Math.min(hover, group.courses.length - 1)];
  const select = (k: string) => {
    setActive(k);
    setHover(0);
  };
  const tabs = useRovingTabs(keys, active, select);
  // Render only the current and previous preview images (previous cross-fades out) instead of every image stacked.
  const lastRef = useRef(preview);
  const [prev, setPrev] = useState<typeof preview | null>(null);
  useEffect(() => {
    if (lastRef.current !== preview) {
      setPrev(lastRef.current);
      lastRef.current = preview;
    }
  }, [preview]);
  const shown = prev && prev.page !== preview.page ? [prev, preview] : [preview];

  return (
    <section id="programmes" className="scroll-mt-20 bg-white py-14 lg:py-20">
      <div className="container-x">
        <Reveal className="mb-8 lg:mb-10">
          <h2 className="h-section max-w-3xl text-teal-ink">
            Choose your <span className="text-teal">training</span>
          </h2>
          <p className="mt-3 max-w-[60ch] text-xl text-muted">All-inclusive fees. Room, meals and certification included.</p>
        </Reveal>

        <Reveal>
          <Ladder />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
          <div className="min-w-0">
            <div
              role="tablist"
              aria-label="Course categories"
              onKeyDown={tabs.onKeyDown}
              className="no-scrollbar relative -mx-4 flex overflow-x-auto border-b border-teal-ink/15 px-4 [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] md:mx-0 md:px-0 md:[mask-image:none]"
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
                    aria-controls="v2-course-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(g.key)}
                    className={`-mb-px shrink-0 border-b-[3px] px-4 py-3 text-xl font-semibold uppercase tracking-wider transition-colors ${on ? "border-pink-deep text-teal-ink" : "border-transparent text-muted hover:text-teal-ink"}`}
                  >
                    {g.label} <span className="text-base text-teal-deep">({g.courses.length})</span>
                  </button>
                );
              })}
            </div>

            <div id="v2-course-panel" role="tabpanel" aria-labelledby={tabId(active)}>
            <ul>
              {group.courses.map((c, i) => {
                const url = href(c.page);
                const cls = "group grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 border-b border-teal-ink/15 py-4 transition-colors hover:bg-sand sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:px-3 lg:py-5";
                const inner = (
                  <>
                    <span className="relative size-14 overflow-hidden sm:hidden">
                      <Image src={c.img} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="hidden text-2xl font-bold text-pink-deep sm:block">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-2xl uppercase leading-tight font-bold text-teal-ink lg:text-[1.7rem]">{c.title}</span>
                      <span className="mt-0.5 block text-lg text-muted">
                        <span className="font-semibold text-teal-deep uppercase tracking-wider">{c.level}</span> · {c.blurb}
                      </span>
                    </span>
                    <ArrowUpRight className="size-6 text-teal-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink-deep" aria-hidden />
                  </>
                );
                return (
                  <li key={c.page} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                    {url.startsWith("/") ? <Link href={url} className={cls}>{inner}</Link> : <a href={url} className={cls}>{inner}</a>}
                  </li>
                );
              })}
            </ul>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-teal-ink">
              {shown.map((c) => (
                <Image key={c.page} src={c.img} alt="" fill sizes="420px" className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${c === preview ? "opacity-100" : "opacity-0"}`} />
              ))}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-night/90 to-transparent p-6 pt-20 text-white">
                <p className="inline-block bg-pink-deep px-2.5 py-0.5 text-base font-bold uppercase tracking-wider">{preview.level}</p>
                <p className="mt-1 text-3xl font-bold uppercase leading-tight">{preview.title}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
