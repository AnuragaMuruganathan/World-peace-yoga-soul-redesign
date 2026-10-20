import { ArrowRight, Check, Gift, X } from "lucide-react";
import Reveal from "../Reveal";
import { feeExcludes, feeIncludes } from "@/data/content";
import { contact } from "@/data/site";

export default function Fees() {
  return (
    <section className="section bg-surface">
      <div className="container-x grid gap-4">
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <Reveal className="rounded-3xl bg-teal-ink p-7 text-white lg:p-10">
            <h2 className="h-section">
              One all-inclusive <span className="text-teal">course fee</span>
            </h2>
            <p className="mt-3 text-xl text-white/75">Room, meals and training in one price.</p>
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {feeIncludes.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-snug">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-teal-deep text-white"><Check className="size-4" aria-hidden /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="rounded-3xl bg-white p-7 ring-1 ring-line lg:p-10">
            <h3 className="text-3xl uppercase text-teal-ink">
              <span className="text-pink-deep">Not</span> included
            </h3>
            <ul className="mt-5 space-y-3">
              {feeExcludes.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-snug text-muted">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-pink/10 text-pink-deep"><X className="size-4" aria-hidden /></span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Offer band: solid pink, nothing busy behind the text */}
        <Reveal delay={0.12} className="flex flex-col gap-5 rounded-3xl bg-pink-deep p-7 text-white md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/15"><Gift className="size-7" aria-hidden /></span>
            <div>
              <p className="text-3xl leading-none font-bold uppercase">Free online classes for a year</p>
              <p className="mt-1.5 text-lg text-white/90">Included when you enroll in any Bali course.</p>
            </div>
          </div>
          <a href={contact.apply} className="btn shrink-0 self-start bg-white text-pink-deep hover:bg-sand md:self-auto">
            Enroll & Get a Free Year Online <ArrowRight className="size-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
