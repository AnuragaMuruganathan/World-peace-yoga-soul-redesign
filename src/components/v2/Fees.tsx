import { Check, Gift, X } from "lucide-react";
import Reveal from "../Reveal";
import { feeExcludes, feeIncludes } from "@/data/content";
import { coursePages, usd } from "@/data/coursePages";
import { contact } from "@/data/site";

const fromUsd = Math.min(...coursePages.map((c) => c.fee.sharedUsd ?? Infinity));

export default function Fees() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="flex flex-col">
          <h2 className="h-section text-teal-ink">
            One fee. <span className="text-teal">Everything</span> included.
          </h2>
          <p className="mt-4 text-xl text-muted">A complete residential experience in Ubud.</p>
          <div className="mt-8 flex items-end gap-3 border-y border-teal-ink/15 py-6">
            <span className="text-lg uppercase tracking-wider text-muted">From</span>
            <span className="text-8xl font-extrabold leading-[0.8] text-pink-deep tabular-nums">{usd(fromUsd)}</span>
            <span className="text-lg uppercase tracking-wider text-muted">USD</span>
          </div>
          <div className="mt-auto flex flex-col gap-4 bg-pink-deep p-6 pt-6 text-white lg:mt-8">
            <Gift className="size-8" aria-hidden />
            <p className="text-3xl font-bold uppercase leading-none">Free online classes for a year</p>
            <p className="text-lg text-white/85">Included with every Bali course.</p>
            <a href={contact.apply} className="btn btn-sq self-start bg-white text-pink-deep hover:bg-sand">Claim Your Place</a>
          </div>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-8">
          <Reveal delay={0.06}>
            <h3 className="border-b-[3px] border-teal-ink pb-3 text-3xl uppercase text-teal-ink">Included</h3>
            <ul>
              {feeIncludes.map((f) => (
                <li key={f} className="flex gap-3 border-b border-teal-ink/15 py-3 text-lg leading-snug">
                  <Check className="mt-0.5 size-5 shrink-0 text-teal-deep" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <h3 className="border-b-[3px] border-pink-deep pb-3 text-3xl uppercase text-teal-ink">Not included</h3>
            <ul>
              {feeExcludes.map((f) => (
                <li key={f} className="flex gap-3 border-b border-teal-ink/15 py-3 text-lg leading-snug text-muted">
                  <X className="mt-0.5 size-5 shrink-0 text-pink-deep" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
