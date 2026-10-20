import Image from "next/image";
import { Award, Flower2, Layers, MapPin } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";

const points = [
  { icon: Award, title: "Yoga Alliance Certified", text: "RYT 100, 200, 300 & 500 hour courses" },
  { icon: Layers, title: "Hatha · Ashtanga · Pranayama", text: "Plus philosophy, anatomy & alignment" },
  { icon: Flower2, title: "Beginner to Advanced", text: "Teaching practice at every level" },
  { icon: MapPin, title: "Serene Ubud Campus", text: "Join us from anywhere in the world" },
];

export default function About() {
  return (
    <section className="section bg-white">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="relative grid h-[420px] grid-cols-[1fr_0.8fr] grid-rows-2 gap-3 sm:h-[520px] lg:h-[600px]">
          <div className="relative row-span-2 overflow-hidden rounded-3xl">
            <Image src="/images/200-hour-kundalini-yttc-in-bali-overview.webp" alt="Student studying yoga philosophy on the mat" fill sizes="(min-width:1024px) 28vw, 55vw" className="object-cover" />
          </div>
          <div className="relative overflow-hidden rounded-3xl">
            <Image src="/images/bali-wpys-bisma-sari-accommodation2.webp" alt="World Peace Yoga School campus in Ubud" fill sizes="(min-width:1024px) 20vw, 40vw" className="object-cover" />
          </div>
          <div className="grid place-content-center rounded-3xl bg-teal-deep p-5 text-center text-white">
            <p className="text-5xl font-extrabold leading-none sm:text-6xl">5,000</p>
            <p className="mt-1 text-lg uppercase leading-tight tracking-wider">Year-old Himalayan tradition</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="h-section text-teal-ink">
              One of Bali’s leading <Accent>yoga schools</Accent>
            </h2>
            <p className="mt-5 text-xl text-muted">
              Globally certified training that unites ancient yogic wisdom with modern science, taught by a dedicated team in the original, traditional way.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="flex h-full gap-4 rounded-2xl bg-surface p-5 ring-1 ring-line/70">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-teal-mist text-teal-deep">
                    <p.icon className="size-6" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xl font-bold leading-tight text-teal-ink">{p.title}</span>
                    <span className="mt-1 block text-muted">{p.text}</span>
                  </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
