import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { href, locations } from "@/data/site";

export default function Locations() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal>
          <h2 className="h-section mb-8 text-teal-ink">
            Our <Accent>locations</Accent>
          </h2>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {locations.map((l, i) => {
            const url = href(l.page);
            const card = (
              <>
                <Image src={l.img} alt="" fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-night/85 via-teal-night/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                  <span className="text-2xl font-bold uppercase tracking-wide text-white lg:text-3xl">
                    {l.name}
                    <span className="sr-only"> yoga teacher training</span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors group-hover:bg-pink-deep">
                    <ArrowUpRight className="size-5" aria-hidden />
                  </span>
                </div>
                {i === 0 && <span className="absolute top-3 left-3 rounded-full bg-pink-deep px-3 py-1 text-sm font-bold uppercase tracking-wider text-white">You are here</span>}
              </>
            );
            const cls = "group relative block aspect-[4/3] overflow-hidden rounded-2xl md:aspect-[16/10]";
            return (
              <Reveal as="li" key={l.name} delay={(i % 3) * 0.05}>
                {url.startsWith("/") ? <Link href={url} className={cls}>{card}</Link> : <a href={url} className={cls}>{card}</a>}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
