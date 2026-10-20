import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coursePages } from "@/data/coursePages";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  const popular = coursePages.filter((c) => c.hours === 200);
  return (
    <main id="main" tabIndex={-1} className="relative overflow-hidden bg-teal-night text-white outline-none">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-teal/25 blur-[120px]" />
      <div className="container-x section relative flex min-h-[70svh] flex-col justify-center">
        <p aria-hidden className="text-[clamp(6rem,22vw,14rem)] leading-[0.8] font-extrabold text-teal/30 tabular-nums">404</p>
        <h1 className="h-display mt-4 max-w-3xl">
          This path leads <span className="text-teal">nowhere</span>
        </h1>
        <p className="mt-5 max-w-xl text-[1.35rem] leading-snug text-white/80">
          The page may have moved. Head back to Bali or pick a teacher training below.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-pink">
            Back to Home <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">WhatsApp Us</a>
        </div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {popular.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 text-lg ring-1 ring-white/20 transition-colors hover:bg-white/20">
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
