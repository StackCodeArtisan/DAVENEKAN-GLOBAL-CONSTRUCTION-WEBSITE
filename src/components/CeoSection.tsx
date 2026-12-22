"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Quote, ShieldCheck, ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

function FacebookBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21h3.32Z" />
    </svg>
  );
}

function InstagramBadgeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function CeoSection() {
  return (
    <section
      id="leadership"
      className="bg-architectural-grid relative overflow-hidden border-y border-slate-200 bg-concrete py-20 lg:py-28"
    >
      {/* Subtle Decorative Structural Lines */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-white/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Architectural CEO Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Structural Safety-Orange Corner Brackets */}
              <div
                className="pointer-events-none absolute -top-3.5 -left-3.5 z-20 h-16 w-16 border-t-4 border-l-4 border-action-orange"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-3.5 -bottom-3.5 z-20 h-16 w-16 border-r-4 border-b-4 border-navy-900"
                aria-hidden="true"
              />

              {/* Portrait Container */}
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-slate-100 via-white to-slate-100 shadow-2xl shadow-navy-900/12">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={COMPANY_INFO.ceo.portrait}
                    alt={`${COMPANY_INFO.ceo.displayName} — Founder & CEO of ${COMPANY_INFO.legalName}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom gradient for crisp nameplate legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />
                </div>

                {/* Executive Name Plate Badge */}
                <div className="relative border-t-2 border-action-orange bg-navy-900 px-6 py-5 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-base font-extrabold tracking-tight text-white sm:text-lg">
                        {COMPANY_INFO.ceo.displayName}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-safety-orange">
                        Founder &amp; CEO
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-200">
                      <ShieldCheck className="h-3.5 w-3.5 text-safety-orange" />
                      {COMPANY_INFO.rcNumber}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Executive Message & Signature */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-action-orange">
              <span className="h-0.5 w-8 bg-action-orange" />
              <span>Message From The CEO</span>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl lg:text-[2.6rem]">
              Leadership Built on Integrity &amp; Precision
            </h2>

            {/* Executive Pull Quote */}
            <blockquote className="relative mt-7 rounded-xl border-l-4 border-action-orange bg-white p-6 shadow-sm sm:p-7">
              <Quote
                className="mb-3 h-8 w-8 text-structural-blue/20"
                aria-hidden="true"
              />
              <p className="font-heading text-lg font-bold leading-snug text-navy-900 sm:text-xl">
                &ldquo;{COMPANY_INFO.ceo.quoteLead}&rdquo;
              </p>
            </blockquote>

            {/* Executive Narrative */}
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
              {COMPANY_INFO.ceo.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Signature Block */}
            <div className="mt-8 border-t border-slate-300/80 pt-6">
              <div className="font-heading text-lg font-extrabold tracking-wide text-navy-900 sm:text-xl">
                {COMPANY_INFO.ceo.name}
              </div>
              <p className="mt-1 text-sm font-medium text-slate-600">
                <em>
                  Chief Executive Officer, Dave Nekan Global Construction
                  Nigeria Limited ({COMPANY_INFO.rcNumber})
                </em>
              </p>
            </div>

            {/* Direct Executive Connect Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=Executive%20Inquiry%20-%20Dave%20Nekan%20Global%20Construction`}
                className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-structural-blue"
              >
                <Mail className="h-4 w-4 text-safety-orange" />
                <span>Connect via Email</span>
              </a>

              <a
                href={COMPANY_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition-colors hover:border-structural-blue hover:text-structural-blue"
              >
                <FacebookBadgeIcon className="h-4 w-4 text-structural-blue" />
                <span>{COMPANY_INFO.social.facebook.label}</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>

              <a
                href={COMPANY_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-navy-900 transition-colors hover:border-action-orange hover:text-action-orange"
              >
                <InstagramBadgeIcon className="h-4 w-4 text-action-orange" />
                <span>{COMPANY_INFO.social.instagram.label}</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
