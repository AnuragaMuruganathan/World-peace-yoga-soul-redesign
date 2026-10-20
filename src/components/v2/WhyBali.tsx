import Image from "next/image";
import Reveal from "../Reveal";

const reasons = [
  { title: "Jungle & Rice Paddies", text: "Waterfalls, forest and ocean energy, far from the noise.", img: "/images/100-hour-yoga-teacher-training-course-in-bali-indonesia-overview.webp", pos: "object-center" },
  { title: "Yogic Vegetarian Food", text: "Three wholesome meals a day for inner stillness.", img: "/images/bali-wpys-bisma-sari-accommodation5.webp", pos: "object-center" },
  { title: "Living Spiritual Culture", text: "Temples, ceremony and a welcoming community.", img: "/images/bali-wpys-bisma-sari-accommodation11.webp", pos: "object-[60%_50%]" },
  { title: "Teach Anywhere", text: "A certificate recognised worldwide.", img: "/images/yttc-in-bali-wpys-display-course23.webp", pos: "object-[50%_35%]" },
];

export default function WhyBali() {
  return (
    <section className="bg-teal-night text-white">
      <Reveal className="container-x flex flex-wrap items-end justify-between gap-4 py-12 lg:py-16">
        <h2 className="h-section max-w-2xl">
          Why train on the <span className="text-teal">Island of the Gods</span>
        </h2>
        <p className="max-w-sm text-xl text-white/70">A natural haven for the inner work of a teacher training.</p>
      </Reveal>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <li key={r.title} className="group relative min-h-[340px] overflow-hidden lg:min-h-[440px]">
            <Image src={r.img} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className={`object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none ${r.pos}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-night via-teal-night/40 to-teal-night/10" />
            <div className="relative flex h-full flex-col justify-between p-6 lg:p-7">
              <span className="text-6xl font-extrabold leading-none text-white/90">0{i + 1}</span>
              <div>
                <h3 className="text-3xl uppercase">{r.title}</h3>
                <p className="mt-2 text-lg text-white/80">{r.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
