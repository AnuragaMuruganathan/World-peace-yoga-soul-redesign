import Image from "next/image";
import Reveal from "../Reveal";
import { contact } from "@/data/site";

export default function Founder() {
  return (
    <section className="bg-teal-ink text-white" aria-labelledby="v2-founder-heading">
      <h2 id="v2-founder-heading" className="sr-only">Our founder</h2>
      {/* Portrait source is 304×380, so it is shown at no more than 320px wide to stay sharp. */}
      <div className="container-x grid items-center gap-10 py-12 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-16 lg:py-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px]">
          <Image src="/images/wpys-guru-ji.jpg" alt="Yogi Vishnu Panigrahi Ji, founder of World Peace Yoga School" fill sizes="320px" className="object-cover object-top" />
          <span className="absolute bottom-0 left-0 bg-pink-deep px-5 py-2.5 text-lg font-semibold uppercase tracking-widest">Founder · 25+ Years</span>
        </div>
        <Reveal>
          <figure>
            <span aria-hidden className="block text-[7rem] leading-[0.6] font-extrabold text-teal">&ldquo;</span>
            <blockquote className="mt-2 text-[clamp(1.8rem,3.2vw,3rem)] font-medium leading-[1.08]">
              <p>My life itself is a message. I am human, I make mistakes, and these mistakes are stepping stones.</p>
            </blockquote>
            <figcaption className="mt-8">
              <cite className="block text-3xl font-bold not-italic uppercase">Yogi Vishnu Panigrahi Ji</cite>
              <span className="mt-1 block max-w-lg text-lg text-white/70">Founder of Samadhi Ashram and World Peace Yoga School.</span>
            </figcaption>
          </figure>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.apply} className="btn btn-sq btn-pink">Apply Now</a>
            <a href={contact.contactPage} className="btn btn-sq btn-ghost-light">Contact Us</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
