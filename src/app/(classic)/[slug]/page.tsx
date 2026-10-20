import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, MapPin, Sparkle, UserCheck } from "lucide-react";
import { coursePages, getCoursePage, usd, type CoursePage } from "@/data/coursePages";
import { courseGroups } from "@/data/courses";
import { SITE_URL, contact, href } from "@/data/site";
import CourseHero from "@/components/course/CourseHero";
import DatesTable from "@/components/course/DatesTable";
import Accordion from "@/components/Accordion";
import Reveal from "@/components/Reveal";
import JsonLd, { faqLd, organizationLd } from "@/components/JsonLd";
import { Accent, SectionHead } from "@/components/ui";
import Teachers from "@/components/bali/Teachers";
import Reviews from "@/components/bali/Reviews";
import ContactBand from "@/components/bali/ContactBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return coursePages.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCoursePage((await params).slug);
  if (!c) return {};
  const description = `${c.tagline} ${c.duration}, ${c.level}. ${c.certification}.`;
  return {
    title: c.title,
    description,
    alternates: { canonical: `/${c.slug}` },
    openGraph: {
      siteName: "World Peace Yoga School",
      locale: "en_US",
      type: "website",
      url: `/${c.slug}`,
      title: c.title,
      description,
      images: [{ url: c.heroImage, alt: c.title }],
    },
    twitter: { card: "summary_large_image", title: c.title, description, images: [c.heroImage] },
  };
}

function courseLd(c: CoursePage) {
  const url = `${SITE_URL}/${c.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: `${c.tagline} ${c.overview[0]}`,
    url,
    image: `${SITE_URL}${c.heroImage}`,
    inLanguage: "en",
    educationalCredentialAwarded: c.certification,
    provider: { "@id": organizationLd["@id"], "@type": "EducationalOrganization", name: organizationLd.name, url: SITE_URL },
    offers: c.fee.rooms.map((r) => ({
      "@type": "Offer",
      name: r.label,
      category: "Paid",
      price: r.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url,
    })),
    hasCourseInstance: c.dates.map((d) => ({
      "@type": "CourseInstance",
      courseMode: "Onsite",
      startDate: d.startDate,
      endDate: d.endDate,
      location: { "@type": "Place", name: "World Peace Yoga School Bali", address: contact.address },
    })),
  };
}

export default async function CoursePageView({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCoursePage((await params).slug);
  if (!c) notFound();

  const siblings = courseGroups
    .flatMap((g) => g.courses)
    .filter((x) => coursePages.some((p) => `${p.slug}.php` === x.page) && x.page !== `${c.slug}.php`)
    .sort((a, b) => Number(b.title.includes(c.style.split("-")[0])) - Number(a.title.includes(c.style.split("-")[0])))
    .slice(0, 3);

  const [ow, oh] = c.overviewSize;
  const half = Math.ceil(c.schedule.length / 2);

  const moduleList = (points: string[]) => (
    <ul className="space-y-1.5 text-lg text-muted">
      {points.map((p) => (
        <li key={p} className="flex gap-2.5">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );

  const syllabusCta = (
    <>
      <p className="text-3xl leading-tight font-bold uppercase">Questions about the syllabus?</p>
      <div className="flex flex-wrap gap-3">
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-white text-pink-deep hover:bg-sand">WhatsApp Us</a>
        <a href={contact.apply} className="btn btn-ghost-light">Apply Now</a>
      </div>
    </>
  );

  return (
    <>
      <JsonLd data={[courseLd(c), faqLd(c.faqs)]} />
      <CourseHero c={c} from={c.fee.shared} />

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Never shown wider than its source, so it stays sharp */}
          <Reveal className="mx-auto w-full overflow-hidden rounded-3xl lg:mx-0 lg:justify-self-end" style={{ maxWidth: ow }}>
            <Image src={c.overviewImage} alt={`${c.title} class in Ubud`} width={ow} height={oh} sizes={`(min-width:1024px) min(45vw, ${ow}px), min(100vw, ${ow}px)`} className="h-auto w-full" />
          </Reveal>
          <div>
            <Reveal>
              <h2 className="h-section text-teal-ink">
                Course <Accent>overview</Accent>
              </h2>
              <div className="mt-4 space-y-3 text-xl text-muted">
                {c.overview.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {c.highlights.map((h, i) => (
                <Reveal as="li" key={h} delay={i * 0.05} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-lg leading-tight ring-1 ring-line/70">
                  <Sparkle className="size-4 shrink-0 fill-teal text-teal" aria-hidden /> {h}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dates & fees */}
      <section id="dates" className="section scroll-mt-20 bg-surface">
        <div className="container-x grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <Reveal>
            <h2 className="h-section mb-6 text-teal-ink">
              Dates & <Accent>fees</Accent>
            </h2>
            <DatesTable dates={c.dates} />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 lg:pt-[4.6rem]">
            <div className="rounded-3xl bg-teal-ink p-7 text-white">
              <h3 className="text-base font-semibold uppercase tracking-widest text-teal-light">Course fee</h3>
              <table className="mt-3 w-full text-left">
                <caption className="sr-only">Course fee by room type, in US dollars</caption>
                <tbody className="divide-y divide-white/15">
                  {c.fee.rooms.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="py-3 pr-4 text-lg leading-tight font-normal text-white/80">{r.label}</th>
                      <td className="py-3 text-right whitespace-nowrap tabular-nums">
                        {r.regular && (
                          <s className="mr-2 text-base text-white/50">
                            <span className="sr-only">Regular price </span>
                            {usd(r.regular)}
                          </s>
                        )}
                        <span className="text-2xl font-bold">{usd(r.price)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {(c.fee.venuesNote || c.fee.note) && (
                <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-base leading-snug text-white/75">
                  {c.fee.venuesNote && (
                    <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-teal-light" aria-hidden />{c.fee.venuesNote}</li>
                  )}
                  {c.fee.note && (
                    <li className="flex gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-teal-light" aria-hidden />{c.fee.note}</li>
                  )}
                </ul>
              )}
            </div>
            <div className="rounded-3xl bg-white p-7 ring-1 ring-line">
              <h3 className="text-2xl uppercase text-teal-ink">Fee includes</h3>
              <ul className="mt-4 space-y-2">
                {c.includes.map((it) => (
                  <li key={it} className="flex gap-2.5 text-lg leading-snug">
                    <Check className="mt-1 size-4 shrink-0 text-teal-deep" aria-hidden /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHead title={<>The <Accent>curriculum</Accent></>} lead={`${c.curriculum.length} modules covering practice, theory and teaching.`} />

          {/* Mobile: collapsed modules */}
          <div className="md:hidden">
            <Accordion
              defaultOpen={null}
              items={c.curriculum.map((m) => ({ title: m.title, content: moduleList(m.points) }))}
            />
            <div className="mt-6 flex flex-col gap-5 rounded-3xl bg-pink-deep p-6 text-white">{syllabusCta}</div>
          </div>

          {/* Tablet and up: full grid */}
          <ul className="hidden gap-3 md:grid md:grid-cols-2 lg:grid-cols-3">
            {c.curriculum.map((m, i) => (
              <Reveal as="li" key={m.title} delay={(i % 3) * 0.06} className="rounded-3xl bg-surface p-6 ring-1 ring-line/70">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-teal-deep/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-2xl uppercase text-teal-ink">{m.title}</h3>
                </div>
                <div className="mt-3">{moduleList(m.points)}</div>
              </Reveal>
            ))}
            <Reveal
              as="li"
              className={`flex flex-col justify-between gap-5 rounded-3xl bg-pink-deep p-6 text-white md:flex-row md:items-center lg:flex-col lg:items-start ${c.curriculum.length % 2 === 0 ? "md:col-span-2" : "md:col-span-1"} ${["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][c.curriculum.length % 3]}`}
            >
              {syllabusCta}
            </Reveal>
          </ul>
        </div>
      </section>

      {/* Daily schedule */}
      <section className="section relative overflow-hidden bg-teal-night text-white">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_2fr] lg:gap-12">
          <Reveal className="flex flex-col">
            <h2 className="h-section">Daily <span className="text-teal">schedule</span></h2>
            <p className="mt-3 text-xl text-white/75">From sunrise practice to evening reflection, every day has a rhythm.</p>
            <div className="relative mt-6 min-h-48 flex-1 overflow-hidden rounded-3xl">
              <Image src={c.heroImage} alt="" fill sizes="(min-width:1024px) 28vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="grid content-start gap-x-8 md:grid-cols-2">
            {[c.schedule.slice(0, half), c.schedule.slice(half)].map((col, k) => (
              <Reveal key={k} delay={k * 0.1}>
                <ol className="grid grid-cols-[auto_1fr] gap-x-5 divide-y divide-white/10">
                  {col.map((s) => (
                    <li key={s.time + s.activity} className="col-span-2 grid grid-cols-subgrid items-baseline py-3.5">
                      <span className="text-base font-semibold whitespace-nowrap text-teal-light tabular-nums">{s.time.replace(/\s*-\s*/, " – ")}</span>
                      <span className="text-lg leading-snug text-white/90">{s.activity}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + FAQ */}
      <section className="section bg-sand">
        <div className="container-x grid gap-4 lg:grid-cols-[1fr_1.6fr] lg:items-start">
          <Reveal className="rounded-3xl bg-teal-deep p-7 text-white lg:p-9">
            <UserCheck className="size-10" aria-hidden />
            <h2 className="mt-4 text-4xl uppercase">Who can join</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {c.eligibility.map((e) => (
                <li key={e} className="rounded-2xl bg-teal-night/35 px-4 py-3 text-lg leading-snug">{e}</li>
              ))}
            </ul>
            <a href={contact.apply} className="btn mt-6 bg-white text-teal-deep hover:bg-sand">Reserve Your Seat</a>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-white p-6 ring-1 ring-line lg:p-9">
            <h2 className="h-section mb-4 text-teal-ink">
              Course <Accent>FAQs</Accent>
            </h2>
            <Accordion items={c.faqs.map((f) => ({ title: f.q, content: f.a }))} />
          </Reveal>
        </div>
      </section>

      <Teachers />

      {/* Other courses */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <h2 className="h-section mb-8 text-teal-ink">
              Explore other <Accent>Bali courses</Accent>
            </h2>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-3">
            {siblings.map((s, i) => (
              <Reveal as="li" key={s.page} delay={i * 0.06}>
                <Link href={href(s.page)} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image src={s.img} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-night/90 via-teal-night/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-white px-3 py-1 text-sm font-bold uppercase tracking-wider text-teal-night">{s.level}</span>
                      <p className="mt-2 text-2xl leading-tight font-bold uppercase">{s.title}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-pink-deep">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Reviews />
      <ContactBand />
    </>
  );
}
