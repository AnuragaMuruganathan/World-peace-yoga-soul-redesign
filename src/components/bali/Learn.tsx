import Image from "next/image";
import { CheckCircle2, Sparkle } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { learnTopics, prerequisites } from "@/data/content";

export default function Learn() {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-4 lg:grid-cols-[1.75fr_1fr]">
        <Reveal className="grid overflow-hidden rounded-3xl bg-surface ring-1 ring-line md:grid-cols-[1fr_0.5fr]">
          <div className="p-7 lg:p-10">
            <h2 className="h-section text-teal-ink">
              What you will <Accent>learn</Accent>
            </h2>
            <p className="mt-3 text-xl text-muted">Daily classes, practice, philosophy and a nourishing diet, plus free online classes for a year.</p>
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {learnTopics.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-lg leading-snug">
                  <Sparkle className="mt-1 size-4 shrink-0 fill-teal text-teal" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-64">
            <Image src="/images/yttc-in-bali-wpys-display-course15.webp" alt="Students in a silent walking meditation outdoors at the Ubud campus" fill sizes="(min-width:1024px) 22vw, (min-width:768px) 33vw, 100vw" className="object-cover object-[72%_30%]" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col rounded-3xl bg-teal-deep p-7 text-white lg:p-9">
          <h2 className="text-4xl uppercase">Prerequisites</h2>
          <p className="mt-2 text-lg text-white/90">Open to everyone with an honest wish to grow.</p>
          <ul className="mt-6 flex flex-1 flex-col justify-between gap-3">
            {prerequisites.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-teal-ink/40 px-4 py-3 text-lg leading-snug">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden /> {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
