import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact, href, quickLinks, registeredWith, socials } from "@/data/site";
import { courseGroups } from "@/data/courses";
import SocialIcon from "./SocialIcon";

const trainings = courseGroups.slice(0, 2);
const headCls = "text-2xl uppercase tracking-wider text-teal-ink lg:text-[1.65rem]";

const reach = [
  { icon: MapPin, text: contact.address, url: contact.map, external: true },
  { icon: Phone, text: contact.phone, url: contact.tel },
  { icon: Mail, text: contact.email, url: `mailto:${contact.email}` },
];

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="container-x pt-14 lg:pt-16">
        <ul className="grid overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line lg:grid-cols-[1.25fr_1fr_1.15fr]">
          {reach.map(({ icon: Icon, text, url, external }, i) => (
            <li key={url} className={i ? "border-t border-line lg:border-t-0 lg:border-l" : ""}>
              <a
                href={url}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center gap-5 px-6 py-5 transition-colors hover:bg-teal-mist/60 lg:px-8 lg:py-7"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-teal-mist text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-white">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className={`min-w-0 text-xl leading-snug text-ink tabular-nums lg:text-[1.375rem] ${url === contact.tel ? "whitespace-nowrap" : "break-words"}`}>{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x grid gap-14 pt-14 pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,2fr)] lg:gap-16 lg:pt-16 lg:pb-10">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:block">
          <div>
            <Image src="/images/wpys-logo.png" alt="World Peace Yoga School" width={250} height={120} className="h-20 w-auto lg:h-24" />
            <p className="mt-5 max-w-md text-xl leading-snug text-muted">
              A vibrant yoga ashram teaching not just practice, but the true understanding, tradition and meaning of yogic science.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Follow us">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} aria-label={s.name} target="_blank" rel="noopener noreferrer" className="grid size-13 place-items-center rounded-full bg-white text-teal-deep shadow-sm ring-1 ring-line transition-colors hover:bg-teal-deep hover:text-white">
                    <SocialIcon name={s.name} className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:mt-11">
            <h2 className={headCls}>Registered With</h2>
            <ul className="mt-4 grid max-w-md grid-cols-6 gap-2.5">
              {registeredWith.map((b) => (
                <li key={b.src} className="grid aspect-square place-items-center rounded-xl bg-white p-1.5 ring-1 ring-line">
                  <Image src={b.src} alt={b.alt} title={b.alt} width={80} height={80} className="h-auto w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-12 sm:grid-cols-[1.35fr_1fr_1fr] sm:gap-10">
          <div>
            <h2 className={headCls}>Quick Links</h2>
            <ul className="mt-4 grid grid-cols-[max-content_max-content] gap-x-8">
              {quickLinks.map((l) => (
                <li key={l.page}>
                  <a href={href(l.page)} className="inline-block py-2 text-xl whitespace-nowrap text-muted transition-colors hover:text-pink-deep lg:text-[1.375rem]">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {trainings.map((g) => (
            <div key={g.key}>
              <h2 className={headCls}>{g.label} YTTC</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {g.courses.map((c) => (
                  <li key={c.page}>
                    <Link href={href(c.page)} className="group flex items-center justify-between gap-3 py-3.5">
                      <span>
                        <span className="block text-2xl font-semibold leading-tight text-teal-ink lg:text-[1.75rem] transition-colors group-hover:text-pink-deep">
                          {c.title.replace(/ (Multi-Style|Kundalini) YTTC$/, "")}
                        </span>
                        <span className="mt-0.5 block text-lg leading-tight text-muted">{c.level}</span>
                      </span>
                      <ArrowUpRight className="size-6 shrink-0 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pink-deep" aria-hidden />
                      <span className="sr-only">{g.label} yoga teacher training</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-teal-night pb-[calc(5rem+env(safe-area-inset-bottom))] text-white/75 md:pb-0">
        <div className="container-x flex flex-col items-center justify-between gap-1 py-2.5 text-center text-lg sm:flex-row sm:text-left lg:text-xl">
          <p>Copyright © {new Date().getFullYear()} World Peace Yoga School. All rights reserved.</p>
          <a href={contact.instagramBali} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition-colors hover:text-white">@bali.worldpeaceyogaschool</a>
        </div>
      </div>
    </footer>
  );
}
