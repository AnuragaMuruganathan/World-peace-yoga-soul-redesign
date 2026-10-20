"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { contact } from "@/data/site";
import { useDialog } from "@/hooks/useDialog";

const KEY = "wpys-promo-dismissed-at";
const SUPPRESS_MS = 7 * 24 * 60 * 60 * 1000;
/** Only the landing pages get the offer; course pages are never interrupted. */
const PAGES = new Set(["/", "/v2"]);

function suppressed() {
  try {
    const at = Number(localStorage.getItem(KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < SUPPRESS_MS;
  } catch {
    return false;
  }
}

function remember() {
  try {
    localStorage.setItem(KEY, String(Date.now()));
  } catch {}
}

export default function PromoPopup() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setShow(false);
    remember();
  }, []);

  const dialogRef = useDialog<HTMLDivElement>(show, close, { initialFocus: closeRef });

  useEffect(() => {
    if (!PAGES.has(pathname ?? "") || suppressed()) return;

    let done = false;
    const trigger = () => {
      if (done || suppressed()) return;
      done = true;
      cleanup();
      setShow(true);
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) trigger();
    };

    // Desktop exit intent: pointer leaves through the top edge of the viewport.
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) trigger();
    };

    // Anyone who already clicked an Apply link has converted; never show them the popup.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && /apply-now/i.test(a.getAttribute("href") ?? "")) {
        remember();
        done = true;
        cleanup();
      }
    };

    function cleanup() {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    if (desktop) document.addEventListener("mouseout", onLeave);
    document.addEventListener("click", onClick, true);
    return () => {
      cleanup();
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  // Hide immediately if the visitor navigates away from a landing page.
  useEffect(() => {
    if (!PAGES.has(pathname ?? "")) setShow(false);
  }, [pathname]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[60] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.2 }}>
          <div aria-hidden tabIndex={-1} className="absolute inset-0 bg-teal-night/70 backdrop-blur-sm" onClick={close} />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-title"
            aria-describedby="promo-desc"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={reduce ? { duration: 0.1 } : { type: "spring", stiffness: 320, damping: 30 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button ref={closeRef} type="button" onClick={close} aria-label="Close offer" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow hover:bg-white">
              <X className="size-5" aria-hidden />
            </button>
            <div className="relative h-44">
              <Image src="/images/bali-location-banner.jpg" alt="" fill sizes="448px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-night/80 to-transparent" />
              <Image src="/images/20-percent-rishi-bali-text.webp" alt="" width={443} height={302} className="absolute bottom-2 left-4 h-28 w-auto drop-shadow-xl" />
            </div>
            <div className="p-6 text-center">
              <h2 id="promo-title" className="text-4xl uppercase text-teal-ink">20% off every Bali course</h2>
              <p id="promo-desc" className="mt-2 text-muted">Start your wellness journey today. Limited time only.</p>
              <a href={contact.apply} onClick={remember} className="btn btn-pink mt-5 w-full">Book Course Now</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
