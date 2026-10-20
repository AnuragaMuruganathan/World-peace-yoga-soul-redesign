import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "../Reveal";
import { contact, href, locations } from "@/data/site";

export default function Closing() {
  return (
    <>
      <section className="bg-teal-night text-white">
        <div className="container-x pt-14 pb-8 lg:pt-20">
          <h2 className="h-section max-w-2xl">
            Also train in <span className="text-teal">Asia</span>
          </h2>
          <p className="mt-3 max-w-[60ch] text-xl text-white/70">The same lineage, in six destinations.</p>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {locations.map((l) => (
            <li key={l.name}>
              <a href={href(l.page)} className="group relative block aspect-[4/5] overflow-hidden">
                <Image src={l.img} alt="" fill sizes="(min-width:1024px) 17vw, (min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-teal-night/90 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-2xl font-bold uppercase lg:text-3xl">
                  {l.name}
                  <ArrowUpRight className="size-6 text-teal-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section relative overflow-hidden bg-pink-deep text-white">
        <Reveal className="container-x flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-5xl text-[clamp(3.4rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.85]">
            Begin your journey in Ubud
          </h2>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={contact.apply} className="btn btn-sq bg-white text-pink-deep hover:bg-sand">
              Apply Now <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-sq btn-ghost-light">WhatsApp</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
