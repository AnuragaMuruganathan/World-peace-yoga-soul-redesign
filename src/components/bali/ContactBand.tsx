import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import { contact } from "@/data/site";

export default function ContactBand() {
  return (
    <section className="section relative overflow-hidden bg-teal-night text-white">
      {/* Subtle brand glow instead of a photo */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_15%_0%,rgb(21_154_163/0.35),transparent_70%),radial-gradient(50%_70%_at_95%_100%,rgb(201_42_98/0.22),transparent_70%)]" />
      <Reveal className="container-x relative flex flex-col items-center text-center">
        <h2 className="h-section max-w-3xl">
          Your Bali journey <span className="text-teal">starts here</span>
        </h2>
        <p className="mt-4 max-w-xl text-xl text-white/80">Seats fill early. Reserve yours or ask us anything.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={contact.apply} className="btn btn-pink">Apply Now <ArrowRight className="size-4" aria-hidden /></a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">WhatsApp Us</a>
        </div>
      </Reveal>
    </section>
  );
}
