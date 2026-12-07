"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { PERSON } from "@/lib/site";

const inquiryTypes = [
  "Build a project",
  "Speaking Engagement",
  "Partnership / Collaboration",
  "Consulting Inquiry",
  "Media / Press",
  "General",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    formData.append("access_key", "be5fa4ea-1cbc-403e-826d-9ccad304b025");
    formData.append("subject", `New Inquiry: ${formData.get("inquiry_type")}`);
    formData.append("from_name", "HouseReed.com Contact Form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-ink-2 px-4 py-3.5 text-[15px] text-paper placeholder:text-dim transition focus:border-gold focus:outline-none";
  const label = "mb-2 block font-mono text-[10.5px] uppercase tracking-[.2em] text-mute";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s build"
        accent="something that lasts."
        lede={
          <p>
            Projects for Mindful Measures, speaking, partnerships and press. Tell me what you are working on and I will read it
            myself.
          </p>
        }
      />

      <section className="pb-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-[22px] border border-gold/30 bg-[radial-gradient(600px_300px_at_50%_0%,rgba(201,164,106,.14),transparent_70%)] p-12 text-center">
                <p className="font-display text-[44px] italic leading-none text-gold-hi">Message received.</p>
                <p className="mt-4 text-mute">I&apos;ll review your inquiry and respond within 48 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 rounded-[22px] border border-white/[.07] bg-ink-2/50 p-6 md:p-9">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={label}>
                      Name *
                    </label>
                    <input id="c-name" type="text" name="name" required autoComplete="name" className={field} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={label}>
                      Email *
                    </label>
                    <input id="c-email" type="email" name="email" required autoComplete="email" className={field} placeholder="you@company.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-org" className={label}>
                    Organization
                  </label>
                  <input id="c-org" type="text" name="organization" autoComplete="organization" className={field} placeholder="Company or organization" />
                </div>
                <fieldset>
                  <legend className={label}>What is it about? *</legend>
                  <div className="flex flex-wrap gap-2">
                    {inquiryTypes.map((t, i) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="inquiry_type" value={t} required defaultChecked={i === 0} className="peer sr-only" />
                        <span className="inline-block rounded-full border border-white/12 px-4 py-2 text-[13px] text-paper/80 transition peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-gold/60 hover:border-gold/50">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="c-msg" className={label}>
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    required
                    rows={6}
                    className={`${field} resize-none`}
                    placeholder="Tell me what you're working on and how we might build it together."
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-400" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-full bg-gold px-8 py-3.5 text-[15px] font-medium text-ink transition hover:bg-gold-hi disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
                >
                  {sending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </Reveal>

          <Reveal className="space-y-12 lg:col-span-5" delay={0.1}>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[.22em] text-dim">Ways to work together</p>
              <ul className="mt-5 divide-y divide-white/[.06] border-y border-white/[.06]">
                {[
                  ["Build", "Platforms, AI staff, websites and films through Mindful Measures."],
                  ["Speak", "Keynotes and workshops on systems design, workforce and AI."],
                  ["Partner", "Employers, funders and cities working on the same gaps."],
                  ["Press", "Interviews and features."],
                ].map(([k, v]) => (
                  <li key={k} className="flex gap-5 py-4">
                    <span className="w-20 shrink-0 font-display text-[22px] italic leading-none text-gold-hi">{k}</span>
                    <span className="text-[14.5px] leading-relaxed text-mute">{v}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5 text-[14.5px] text-mute">
              <p>
                <span className="mb-1 block font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">Based in</span>
                Milwaukee, Wisconsin · 53206
              </p>
              <p>
                <span className="mb-1 block font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">LinkedIn</span>
                <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper transition hover:text-gold">
                  linkedin.com/in/reginaldreedjr ↗
                </a>
              </p>
              <p>
                <span className="mb-1 block font-mono text-[10.5px] uppercase tracking-[.2em] text-gold">Mindful Measures</span>
                <a href="https://mindfulmeasuresinc.com" target="_blank" rel="noopener noreferrer" className="text-paper transition hover:text-gold">
                  mindfulmeasuresinc.com ↗
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
