import Image from "next/image";
import { Quote } from "lucide-react";
import Reveal from "../Reveal";
import { contact } from "@/data/site";

export default function Founder() {
  return (
    <section className="relative overflow-hidden bg-teal-ink text-white" aria-labelledby="founder-heading">
      <h2 id="founder-heading" className="sr-only">Our founder</h2>
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-48 size-[34rem] rounded-full bg-teal/20 blur-[110px]" />
      <div className="container-x relative grid items-center gap-8 py-14 md:grid-cols-[300px_1fr] lg:grid-cols-[320px_1fr] lg:gap-16 lg:py-16">
        <Reveal className="relative mx-auto w-full max-w-[300px] md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-8 ring-white/5">
            <Image src="/images/wpys-guru-ji.jpg" alt="Yogi Vishnu Panigrahi Ji, founder of World Peace Yoga School" fill sizes="320px" className="object-cover" />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-pink-deep px-5 py-2 text-base font-semibold whitespace-nowrap uppercase tracking-widest">
            Founder · 25+ Years
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure>
            <Quote className="size-12 text-teal" aria-hidden />
            <blockquote className="mt-3 text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-[1.12]">
              <p>My life itself is a message. I am human, I make mistakes, and these mistakes are stepping stones — they teach me the greatest of lessons.</p>
            </blockquote>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
              <figcaption>
                <cite className="block text-3xl font-bold not-italic uppercase">Yogi Vishnu Panigrahi Ji</cite>
                <span className="mt-1 block text-lg text-white/70">Founder of Samadhi Ashram & World Peace Yoga School — devoted to spreading yoga, charity and peace.</span>
              </figcaption>
              <div className="flex flex-wrap gap-3">
                <a href={contact.apply} className="btn btn-pink">Apply Now</a>
                <a href={contact.contactPage} className="btn btn-ghost-light">Contact Us</a>
              </div>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
