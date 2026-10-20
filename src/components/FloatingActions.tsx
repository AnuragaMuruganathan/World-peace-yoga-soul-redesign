import Image from "next/image";
import { Phone } from "lucide-react";
import { contact } from "@/data/site";

export default function FloatingActions() {
  return (
    <>
      {/* Desktop: a single WhatsApp button (header already carries Apply Now). */}
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in new tab)"
        className="group fixed right-5 bottom-5 z-30 hidden size-14 place-items-center rounded-full bg-white shadow-lg ring-1 ring-line transition-transform hover:-translate-y-0.5 motion-reduce:transition-none lg:grid"
      >
        <span className="absolute inset-0 rounded-full bg-[#25d366]/25 motion-safe:animate-ping [animation-duration:2.4s] [animation-iteration-count:3]" aria-hidden />
        <Image src="/images/whatsapp.png" alt="" width={40} height={40} className="relative size-10" />
      </a>

      {/* Mobile and tablet: bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 font-semibold uppercase tracking-wide text-teal-ink">
          <Image src="/images/whatsapp.png" alt="" width={24} height={24} className="size-6" /> WhatsApp
          <span className="sr-only">(opens in new tab)</span>
        </a>
        <a href={contact.tel} className="flex h-14 items-center justify-center gap-2 border-x border-line font-semibold uppercase tracking-wide text-teal-ink">
          <Phone className="size-5 text-teal" aria-hidden /> Call
        </a>
        <a href={contact.apply} className="flex h-14 items-center justify-center bg-pink-deep font-semibold uppercase tracking-wide text-white">Apply Now</a>
      </div>
    </>
  );
}
