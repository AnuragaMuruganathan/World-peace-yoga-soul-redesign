import Image from "next/image";
import Reveal from "../Reveal";

const points = [
  { title: "Yoga Alliance Certified", text: "RYT 100, 200, 300 and 500 hour courses." },
  { title: "Many Styles, One Root", text: "Hatha, Ashtanga, Kundalini and Pranayama." },
  { title: "Beginner to Advanced", text: "Teaching practice built in at every level." },
  { title: "Residential in Ubud", text: "Room, meals and training on one campus." },
];

export default function Intro() {
  return (
    <section className="bg-sand">
      <div className="container-x grid lg:grid-cols-12">
        <Reveal className="py-14 lg:col-span-7 lg:py-20 lg:pr-14">
          <h2 className="text-[clamp(2.4rem,5vw,4.6rem)] font-bold uppercase leading-[0.95] text-teal-ink">
            One of Bali’s leading yoga schools, rooted in a <span className="text-teal">5,000-year</span> Himalayan tradition.
          </h2>
          <p className="mt-6 max-w-xl text-xl text-muted">
            Ancient yogic wisdom meets modern science, taught the original, traditional way.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="relative -mx-4 min-h-[360px] md:-mx-8 lg:col-span-5 lg:mx-0 lg:-mr-8">
          <Image src="/images/200-hour-kundalini-yttc-in-bali-overview.webp" alt="Student studying yoga philosophy on the mat in Ubud" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </Reveal>
      </div>
      <div className="border-y border-teal-ink/15">
        <ol className="container-x grid sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06} className={`py-7 sm:px-6 lg:py-9 ${i > 0 ? "border-t border-teal-ink/15 sm:border-t-0" : ""} ${i % 2 ? "sm:border-l sm:border-teal-ink/15" : "sm:pl-0"} ${i > 1 ? "sm:border-t sm:border-teal-ink/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}>
              <span className="text-5xl font-extrabold leading-none text-pink-deep">0{i + 1}</span>
              <h3 className="mt-3 text-2xl uppercase text-teal-ink">{p.title}</h3>
              <p className="mt-1 text-lg text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
