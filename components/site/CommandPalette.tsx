"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PERSON, WORK, STATIONS } from "@/lib/site";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

/** ⌘K / Ctrl+K quick navigation: every section, page, product and action, one keystroke away. */
export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const go = (href: string) => () => {
    setOpen(false);
    if (href.startsWith("http")) window.open(href, "_blank", "noopener,noreferrer");
    else router.push(href);
  };

  const items: Item[] = useMemo(
    () => [
      { id: "home", group: "Go to", label: "Home", run: go("/") },
      { id: "loop", group: "Go to", label: "The Loop", hint: "How the companies connect", run: go("/#loop") },
      { id: "work", group: "Go to", label: "Work", hint: "Software I've designed and built", run: go("/#work") },
      { id: "studio", group: "Go to", label: "Studio", hint: "3D, film and AI", run: go("/#studio") },
      { id: "about", group: "Go to", label: "About", run: go("/about") },
      { id: "writing", group: "Go to", label: "Writing & research", run: go("/writing") },
      { id: "media", group: "Go to", label: "Media & press", run: go("/media") },
      { id: "contact", group: "Go to", label: "Contact", hint: "Start a project or book a talk", run: go("/contact") },
      ...STATIONS.map((s) => ({ id: `st-${s.id}`, group: "The Loop", label: `${s.verb}: ${s.entity}`, run: go(`/#loop-${s.id}`) })),
      ...WORK.map((w) => ({
        id: `w-${w.id}`,
        group: "Products",
        label: w.name,
        hint: w.kind,
        run: w.href ? go(w.href) : go(`/#work-${w.id}`),
      })),
      { id: "message", group: "Actions", label: "Send me a message", hint: "Projects, speaking, partnerships", run: go("/contact") },
      {
        id: "copy-link",
        group: "Actions",
        label: "Copy this site's link",
        run: () => {
          navigator.clipboard?.writeText("https://www.housereed.com");
          setToast("Link copied");
          setOpen(false);
        },
      },
      { id: "linkedin", group: "Actions", label: "Open LinkedIn", run: go(PERSON.linkedin) },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return items;
    return items.filter((it) => `${it.group} ${it.label} ${it.hint ?? ""}`.toLowerCase().includes(t));
  }, [q, items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
      setTimeout(() => input.current?.focus(), 30);
    }
  }, [open]);
  useEffect(() => setI(0), [q]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI((v) => Math.min(v + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI((v) => Math.max(v - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[i]?.run();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Quick navigation"
              initial={{ y: 14, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 8, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[620px] overflow-hidden rounded-2xl border border-white/10 bg-ink-2/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]"
              onKeyDown={onListKey}
            >
              <div className="flex items-center gap-3 border-b border-white/[.07] px-5">
                <span className="text-gold" aria-hidden>
                  ⌕
                </span>
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Where to? Try “REIGN”, “Train” or “contact”"
                  className="h-14 w-full bg-transparent text-[15px] text-paper placeholder:text-dim focus:outline-none"
                  aria-label="Search the site"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-activedescendant={filtered[i] ? `pal-${filtered[i].id}` : undefined}
                />
                <kbd className="rounded bg-white/[.07] px-1.5 py-0.5 font-mono text-[10.5px] text-mute">ESC</kbd>
              </div>
              <ul id="palette-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2" data-lenis-prevent>
                {filtered.length === 0 && <li className="px-4 py-8 text-center text-sm text-dim">Nothing matches “{q}”.</li>}
                {filtered.map((it, idx) => {
                  const head = it.group !== lastGroup ? it.group : null;
                  lastGroup = it.group;
                  return (
                    <li key={it.id} role="presentation">
                      {head && <div className="px-3 pb-1 pt-3 font-mono text-[10.5px] uppercase tracking-[.2em] text-dim">{head}</div>}
                      <button
                        id={`pal-${it.id}`}
                        role="option"
                        aria-selected={idx === i}
                        onMouseMove={() => setI(idx)}
                        onClick={it.run}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14.5px] transition ${
                          idx === i ? "bg-gold/[.12] text-paper" : "text-mute"
                        }`}
                      >
                        <span>{it.label}</span>
                        {it.hint && <span className="ml-4 truncate text-[12px] text-dim">{it.hint}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between border-t border-white/[.07] px-5 py-2.5 font-mono text-[10.5px] text-dim">
                <span>↑ ↓ to move · ↵ to open</span>
                <span className="text-gold/70">built by Mindful Measures</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full bg-gold px-4 py-2 text-sm text-ink"
            role="status"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
