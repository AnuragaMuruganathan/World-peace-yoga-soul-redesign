"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { contact, href, nav, type NavItem } from "@/data/site";
import { useDialog } from "@/hooks/useDialog";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function NavAnchor({ page, className, children, onClick }: { page: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  const url = href(page);
  if (url.startsWith("/")) return <Link href={url} className={className} onClick={onClick}>{children}</Link>;
  return <a href={url} className={className} onClick={onClick}>{children}</a>;
}

function MegaPanel({ item, id }: { item: NavItem; id: string }) {
  const reduce = useReducedMotion();
  const groups = item.groups ?? [];
  const wide = groups.length > 1;
  return (
    <div id={id} className={`absolute top-full z-50 ${wide ? "inset-x-0 flex justify-center" : "left-0"}`}>
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: reduce ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pt-2"
      >
        <div
          className="grid gap-x-8 gap-y-5 rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-20px_rgb(7_42_45/0.35)]"
          style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(${wide ? 200 : 190}px, 1fr))` }}
        >
          {groups.map((g, i) => (
            <div key={i}>
              {g.title &&
                (g.titlePage ? (
                  <NavAnchor page={g.titlePage} className="mb-2 block text-base font-bold uppercase tracking-wider text-teal-deep hover:text-pink-deep">
                    {g.title}
                  </NavAnchor>
                ) : (
                  <p className="mb-2 text-base font-bold uppercase tracking-wider text-teal-deep">{g.title}</p>
                ))}
              <ul>
                {g.links.map((l) => (
                  <li key={l.page}>
                    <NavAnchor page={l.page} className="block py-1.5 text-[1.02rem] text-ink/80 transition-colors hover:text-pink-deep">
                      {l.label}
                    </NavAnchor>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Header() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const drawerRef = useDialog<HTMLElement>(drawer, () => setDrawer(false), { initialFocus: closeBtn });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Fixed-height sticky header: on scroll the whole bar slides up by the top strip's height (transform only, no reflow). */}
      <header className={`sticky top-0 z-40 transition-transform duration-300 ease-out motion-reduce:transition-none ${scrolled ? "-translate-y-10" : "translate-y-0"}`}>
        <div className="bg-teal-night text-white/85" aria-hidden={scrolled || undefined} inert={scrolled || undefined}>
          <div className="container-x flex h-10 items-center justify-between gap-4 text-[0.95rem] tracking-wide">
            <div className="flex items-center gap-5">
              <a href={contact.tel} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" aria-hidden /> {contact.phone}</a>
              <a href={`mailto:${contact.email}`} className="hidden items-center gap-1.5 hover:text-white sm:flex"><Mail className="size-3.5" aria-hidden /> {contact.email}</a>
            </div>
            <a href={contact.apply} className="hidden items-center gap-2 font-semibold uppercase tracking-widest text-white underline decoration-pink decoration-2 underline-offset-4 hover:decoration-white md:flex">
              <span className="size-2 rounded-full bg-pink" aria-hidden />
              20% off all Bali courses — limited time
            </a>
          </div>
        </div>

        <div className={`border-b bg-white/95 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${scrolled ? "border-line shadow-[0_8px_30px_-18px_rgb(7_42_45/0.4)]" : "border-transparent"}`}>
          <div className="container-x relative flex h-20 items-center justify-between gap-6">
            <Link href="/" aria-label="World Peace Yoga School — Home" className="shrink-0">
              <Image
                src="/images/wpys-logo.png"
                alt="World Peace Yoga School"
                width={117}
                height={56}
                priority
                className={`h-14 w-auto origin-left transition-transform duration-300 motion-reduce:transition-none ${scrolled ? "scale-[0.8]" : "scale-100"}`}
              />
            </Link>

            <nav aria-label="Main" className="hidden xl:block" onMouseLeave={() => setOpen(null)}>
              <ul className="flex items-center gap-1">
                {nav.map((item) => {
                  const panelId = `mega-${slug(item.label)}`;
                  const isOpen = open === item.label;
                  return (
                    <li
                      key={item.label}
                      className={(item.groups?.length ?? 0) > 1 ? "" : "relative"}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.groups ? item.label : null)}
                      onBlur={(e) => {
                        if (isOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape" && isOpen) {
                          e.stopPropagation();
                          setOpen(null);
                          triggers.current[item.label]?.focus();
                        }
                      }}
                    >
                      {item.groups ? (
                        <button
                          ref={(el) => {
                            triggers.current[item.label] = el;
                          }}
                          type="button"
                          className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[1.08rem] font-semibold uppercase tracking-wider transition-colors ${isOpen || item.label === "Bali" ? "text-teal-deep" : "text-ink hover:text-teal-deep"}`}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(isOpen ? null : item.label)}
                        >
                          {item.label}
                          <ChevronDown className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                      ) : (
                        <NavAnchor page={item.page!} className="block rounded-full px-3.5 py-2 text-[1.08rem] font-semibold uppercase tracking-wider text-ink transition-colors hover:text-teal-deep">
                          {item.label}
                        </NavAnchor>
                      )}
                      <AnimatePresence>{isOpen && item.groups && <MegaPanel item={item} id={panelId} />}</AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a href={contact.apply} className="btn btn-pink hidden sm:inline-flex">Apply Now</a>
              <button
                type="button"
                className="grid size-12 place-items-center rounded-full text-teal-ink hover:bg-teal-mist xl:hidden"
                aria-label="Open menu"
                aria-expanded={drawer}
                aria-controls="mobile-menu"
                onClick={() => setDrawer(true)}
              >
                <Menu className="size-7" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Drawer lives outside the transformed header so position:fixed stays relative to the viewport. */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-50 xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.2 }}>
            <div aria-hidden className="absolute inset-0 bg-teal-night/60" onClick={() => setDrawer(false)} />
            <motion.aside
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
              tabIndex={-1}
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={reduce ? { duration: 0.1 } : { type: "spring", stiffness: 380, damping: 38 }}
              className="absolute inset-y-0 right-0 flex w-[min(92vw,420px)] flex-col bg-white outline-none"
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <Image src="/images/wpys-logo.png" alt="World Peace Yoga School" width={100} height={48} className="h-12 w-auto" />
                <button ref={closeBtn} type="button" aria-label="Close menu" className="grid size-12 place-items-center rounded-full hover:bg-teal-mist" onClick={() => setDrawer(false)}>
                  <X className="size-6" aria-hidden />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
                {nav.map((item) => {
                  const subId = `drawer-${slug(item.label)}`;
                  return (
                    <div key={item.label} className="border-b border-line/70">
                      {item.groups ? (
                        <>
                          <button
                            type="button"
                            className="flex min-h-11 w-full items-center justify-between py-3.5 text-xl font-semibold uppercase tracking-wide"
                            aria-expanded={expanded === item.label}
                            aria-controls={subId}
                            onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                          >
                            {item.label}
                            <ChevronDown className={`size-5 text-teal transition-transform ${expanded === item.label ? "rotate-180" : ""}`} aria-hidden />
                          </button>
                          {expanded === item.label && (
                            <div id={subId} className="space-y-4 pb-4">
                              {item.groups.map((g, i) => (
                                <div key={i}>
                                  {g.title && <p className="mb-1 font-bold uppercase tracking-wider text-teal-deep">{g.title}</p>}
                                  <ul>
                                    {g.links.map((l) => (
                                      <li key={l.page}>
                                        <NavAnchor page={l.page} className="flex min-h-11 items-center py-1.5 text-lg text-ink/80" onClick={() => setDrawer(false)}>{l.label}</NavAnchor>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <NavAnchor page={item.page!} className="flex min-h-11 items-center py-3.5 text-xl font-semibold uppercase tracking-wide" onClick={() => setDrawer(false)}>{item.label}</NavAnchor>
                      )}
                    </div>
                  );
                })}
              </nav>
              <div className="grid grid-cols-2 gap-3 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <a href={contact.tel} className="btn btn-ghost">Call Us</a>
                <a href={contact.apply} className="btn btn-pink">Apply Now</a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
