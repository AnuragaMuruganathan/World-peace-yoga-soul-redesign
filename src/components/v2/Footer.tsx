import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { coursePages } from "@/data/coursePages";
import { contact, href, quickLinks, registeredWith, socials } from "@/data/site";
import SocialIcon from "../SocialIcon";

const styles = ["Multi-Style", "Kundalini"] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal-night pb-[calc(5rem+env(safe-area-inset-bottom))] text-white md:pb-0">
      <div className="container-x grid border-b border-white/10 lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col py-12 lg:border-r lg:border-white/10 lg:py-14 lg:pr-12">
          <Image src="/images/wpys-logo.png" alt="World Peace Yoga School" width={133} height={64} className="h-16 w-auto self-start brightness-0 invert" />
          <p className="mt-6 max-w-md text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium leading-[1.1]">
            Not just practice, but the true meaning of yogic science.
          </p>
          <ul className="mt-8 flex" aria-label="Follow us">
            {socials.map((s, i) => (
              <li key={s.name} className={i ? "-ml-px" : ""}>
                <a href={s.url} aria-label={s.name} target="_blank" rel="noopener noreferrer" className="grid size-12 place-items-center border border-white/25 text-white transition-colors hover:border-teal hover:bg-teal">
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 lg:mt-auto lg:pt-10">
            <h2 className="text-lg uppercase tracking-wider text-white/70">Registered With</h2>
            <ul className="mt-4 flex flex-wrap items-center gap-4">
              {registeredWith.map((b) => (
                <li key={b.src}>
                  <Image src={b.src} alt={b.alt} title={b.alt} width={40} height={40} className="size-10 object-contain opacity-70 mix-blend-screen grayscale invert transition-opacity hover:opacity-100" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-12 lg:border-t-0 lg:py-14 lg:pl-12">
          <h2 className="text-3xl uppercase">Bali Teacher Trainings</h2>
          <div className="mt-6 grid gap-px bg-white/10 ring-1 ring-white/10">
            {styles.map((style) => (
              <div key={style} className="grid grid-cols-[104px_repeat(4,1fr)] gap-px bg-white/10 sm:grid-cols-[150px_repeat(4,1fr)]">
                <p className="flex items-center bg-teal-ink px-3 text-base font-semibold uppercase tracking-wide sm:px-4 sm:text-lg sm:tracking-wider">{style}</p>
                {coursePages
                  .filter((c) => c.style === style)
                  .sort((a, b) => a.hours - b.hours)
                  .map((c) => (
                    <Link key={c.slug} href={`/${c.slug}`} className="group flex items-baseline justify-between bg-teal-night px-2.5 py-3 transition-colors hover:bg-teal sm:px-4 sm:py-4">
                      <span className="text-3xl font-extrabold leading-none sm:text-4xl">{c.hours}</span>
                      <ArrowUpRight className="hidden size-4 text-teal-light transition-colors group-hover:text-white sm:block" aria-hidden />
                      <span className="sr-only">hour {style} teacher training</span>
                    </Link>
                  ))}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="border-b border-white/15 pb-2 text-xl uppercase tracking-wider text-teal-light">Quick Links</h2>
              <ul className="mt-2 grid grid-cols-2 gap-x-4">
                {quickLinks.map((l) => (
                  <li key={l.page}>
                    <a href={href(l.page)} className="inline-block py-1.5 text-lg text-white/70 transition-colors hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="border-b border-white/15 pb-2 text-xl uppercase tracking-wider text-teal-light">Visit Ubud</h2>
              <ul className="mt-2 text-lg text-white/70">
                <li><a href={contact.map} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-white">{contact.address}</a></li>
                <li><a href={contact.tel} className="inline-block py-1.5 tabular-nums hover:text-white">{contact.phone}</a></li>
                <li><a href={`mailto:${contact.email}`} className="inline-block py-1.5 break-all hover:text-white">{contact.email}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <p aria-hidden className="pointer-events-none -mb-[0.16em] select-none text-center text-[clamp(3rem,11vw,11rem)] leading-none font-extrabold whitespace-nowrap uppercase text-teal/15">
        World Peace
      </p>

      <div className="relative border-t border-white/10 bg-teal-night">
        <div className="container-x flex flex-col gap-3 py-4 text-base text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} World Peace Yoga School. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#main" className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-white hover:text-teal">
              Top <ArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
