import Image from "next/image";
import { Quote, Star } from "lucide-react";
import Reveal from "../Reveal";
import { Accent } from "../ui";
import { reviewPlatforms, reviews } from "@/data/content";

export default function Reviews() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_2fr] lg:gap-10">
        <Reveal className="flex flex-col">
          <h2 className="h-section text-teal-ink">
            What our <Accent>graduates</Accent> say
          </h2>
          <p className="mt-4 text-xl text-muted">Students from around the world, on teachers, rooms and the journey.</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Reviewed on">
            {reviewPlatforms.map((p) => (
              <li key={p.name} className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 ring-1 ring-line">
                <Image src={p.img} alt="" width={28} height={28} className="size-7 object-contain" />
                <span className="text-base leading-none text-muted">{p.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal as="li" key={r.name} delay={i * 0.07} className={`relative flex flex-col rounded-3xl p-6 lg:p-7 ${i === 0 || i === 3 ? "bg-teal-ink text-white" : "bg-white ring-1 ring-line"}`}>
              <Quote className={`absolute top-5 right-5 size-10 ${i === 0 || i === 3 ? "text-teal" : "text-teal/25"}`} aria-hidden />
              <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-[#f5b301] text-[#f5b301]" aria-hidden />
                ))}
              </div>
              <blockquote className={`mt-4 flex-1 text-xl leading-snug ${i === 0 || i === 3 ? "text-white/90" : "text-ink"}`}>“{r.text}”</blockquote>
              <div className="mt-5 flex items-center gap-3">
                <Image src={r.img} alt="" width={52} height={52} className="size-13 rounded-full object-cover ring-2 ring-teal" />
                <div>
                  <p className="text-xl font-bold uppercase leading-none">{r.name}</p>
                  <p className={`mt-1 ${i === 0 || i === 3 ? "text-white/65" : "text-muted"}`}>{r.from}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
