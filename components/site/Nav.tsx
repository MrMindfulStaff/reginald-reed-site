"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, PERSON } from "@/lib/site";

export function openPalette() {
  window.dispatchEvent(new CustomEvent("open-palette"));
}

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href.startsWith("/#") ? false : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-b border-white/[.06] bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 md:px-8" aria-label="Main">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${PERSON.name}, home`}>
            <Image src="/brand/knot.png" alt="" width={28} height={28} className="transition-transform duration-700 group-hover:rotate-[90deg]" priority />
            <span className="font-display text-[22px] leading-none tracking-tight text-paper">
              Reginald Reed <span className="text-gold">Jr.</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13.5px] transition-colors ${
                    isActive(n.href) ? "text-gold-hi" : "text-mute hover:text-paper"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[12px] text-mute transition hover:border-gold/50 hover:text-paper md:flex"
              aria-label="Open quick navigation"
            >
              <span>Jump to</span>
              <kbd className="rounded bg-white/[.07] px-1.5 py-0.5 font-mono text-[11px] text-gold">{isMac ? "⌘K" : "Ctrl K"}</kbd>
            </button>
            <Link
              href="/contact"
              className="hidden rounded-full bg-gold px-4 py-2 text-[13px] font-medium text-ink transition hover:bg-gold-hi sm:inline-flex"
            >
              Start a project
            </Link>
            <button
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-4 bg-paper transition ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-4 bg-paper transition ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/95 px-6 pt-24 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1">
              {[{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Contact" }].map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/[.06] py-3 font-display text-[40px] leading-tight text-paper">
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block eyebrow">
              LinkedIn ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
