import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { careers } from "@/data/content";

export default function Career() {
  return (
    <section className="section bg-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <Reveal>
            <h2 className="h-section text-teal-ink">
              Your yoga career after <Accent>RYT certification</Accent>
            </h2>
            <p className="mt-4 text-xl text-muted">Register as an RYT with Yoga Alliance USA and teach with confidence, anywhere in the world.</p>
          </Reveal>
          <ol className="mt-7 grid gap-3 sm:grid-cols-2">
            {careers.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.05} className="flex h-full items-center gap-4 rounded-2xl bg-surface px-4 py-3.5 ring-1 ring-line/70">
                  <span className="text-3xl font-extrabold text-teal-deep/80 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-tight text-ink">{c}</span>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={0.1} className="rounded-3xl bg-white p-6 shadow-[0_24px_50px_-28px_rgb(7_42_45/0.35)] ring-1 ring-line lg:p-8">
          {/* One source image holds all three marks; each tile crops to one logo so they share a height and a single tonal treatment. */}
          <div role="img" aria-label="Certifications: Yoga Alliance RYT, ISO and Yoga Alliance International" className="grid grid-cols-3 gap-3 sm:gap-5">
            {["object-left", "object-center", "object-right"].map((pos) => (
              <div key={pos} className="group relative aspect-square overflow-hidden rounded-2xl bg-surface">
                <Image
                  src="/images/bali-certificates.webp"
                  alt=""
                  fill
                  sizes="(min-width:1024px) 14vw, 30vw"
                  className={`scale-[0.82] object-cover ${pos} opacity-75 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0`}
                />
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-5">
            <BadgeCheck className="size-7 shrink-0 text-teal-deep" aria-hidden />
            <p className="text-lg leading-tight text-teal-ink">Internationally recognised RYT 200 · 300 · 500 certificates</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
