"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useDialog } from "@/hooks/useDialog";

type Img = { src: string; alt: string };

export default function Lightbox({ images, index, onChange }: { images: Img[]; index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => index !== null && onChange((index + d + images.length) % images.length), [index, images.length, onChange]);

  const reduce = useReducedMotion();
  const close = useCallback(() => onChange(null), [onChange]);
  // Focus trap, Escape, scroll lock and focus restore to the opening thumbnail.
  const dialogRef = useDialog<HTMLDivElement>(index !== null, close, { initialFocus: closeRef });

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div ref={dialogRef} role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[60] flex items-center justify-center bg-teal-night/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button ref={closeRef} type="button" aria-label="Close" onClick={close} className="absolute top-4 right-4 z-10 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X className="size-6" aria-hidden />
          </button>
          <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 z-10 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6">
            <ChevronLeft className="size-7" aria-hidden />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 z-10 grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6">
            <ChevronRight className="size-7" aria-hidden />
          </button>
          <AnimatePresence mode="wait">
            <motion.div key={index} className="relative h-[78svh] w-full max-w-6xl" initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.25 }}>
              <Image src={images[index].src} alt={images[index].alt} fill sizes="(min-width:1152px) 1152px, 100vw" className="object-contain" />
            </motion.div>
          </AnimatePresence>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-lg text-white/70" aria-live="polite">
            {index + 1} / {images.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
