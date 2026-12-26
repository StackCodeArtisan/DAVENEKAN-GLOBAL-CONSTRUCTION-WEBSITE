"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Briefcase,
  Compass,
  BookOpen,
  Award,
} from "lucide-react";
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

const SECTION_ICONS = [Briefcase, Compass, BookOpen, Award];

export function CeoSection() {
  const { ceo } = COMPANY_INFO;

  return (
    <section
      id="leadership"
      className="bg-architectural-grid relative overflow-x-clip border-y border-slate-200 bg-concrete py-20 lg:py-28"
    >
      {/* Subtle Decorative Structural Surface */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-white/75 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Sticky Architectural CEO Portrait & Executive Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="mx-auto w-full max-w-md lg:sticky lg:top-36 lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Structural Safety-Orange & Deep Navy Corner Brackets */}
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
                    src={ceo.portrait}
                    alt={`${ceo.displayName} — ${ceo.title} of ${COMPANY_INFO.legalName}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom gradient for nameplate legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent" />
                </div>

                {/* Executive Name Plate Badge */}
                <div className="relative border-t-2 border-action-orange bg-navy-900 px-6 py-5 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-base font-extrabold tracking-tight text-white sm:text-lg">
                        {ceo.displayName}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-safety-orange">
                        {ceo.title}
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

            {/* Verified Enterprise Milestones Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {ceo.milestones.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3 text-center shadow-xs"
                >
                  <div className="font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Executive Connect Actions */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Direct Executive Channels
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=Executive%20Inquiry%20-%20Dave%20Nekan%20Global%20Construction`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-structural-blue"
                >
                  <Mail className="h-4 w-4 text-safety-orange" />
                  <span>Connect via Email</span>
                </a>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={COMPANY_INFO.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-concrete px-3 py-2 text-xs font-bold text-navy-900 transition-colors hover:border-structural-blue hover:bg-white hover:text-structural-blue"
                  >
                    <FacebookBadgeIcon className="h-3.5 w-3.5 shrink-0 text-structural-blue" />
                    <span className="truncate">
                      {COMPANY_INFO.social.facebook.label}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                  </a>
                  <a
                    href={COMPANY_INFO.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-concrete px-3 py-2 text-xs font-bold text-navy-900 transition-colors hover:border-action-orange hover:bg-white hover:text-action-orange"
                  >
                    <InstagramBadgeIcon className="h-3.5 w-3.5 shrink-0 text-action-orange" />
                    <span className="truncate">Instagram</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Full Structured Executive Biography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-action-orange">
              <span className="h-0.5 w-8 bg-action-orange" />
              <span>Executive Leadership Profile</span>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              {ceo.biographyTitle}
            </h2>

            {/* Executive Overview Lead Card */}
            <div className="mt-6 rounded-xl border border-slate-200 border-l-4 border-l-action-orange bg-white p-6 shadow-xs sm:p-7">
              <p className="text-base leading-relaxed font-medium text-slate-800 sm:text-[1.05rem]">
                {ceo.overview}
              </p>
            </div>

            {/* Structured Biography Subsections */}
            <div className="mt-7 space-y-6">
              {ceo.biographySections.map((section, idx) => {
                const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
                return (
                  <article
                    key={section.id}
                    className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7"
                  >
                    <div className="flex items-start gap-3.5 border-b border-slate-100 pb-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-structural-blue/15 bg-structural-blue/5 text-structural-blue">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-action-orange">
                          Section {section.number}
                        </span>
                        <h3 className="mt-0.5 font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
                          {section.heading}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700 sm:text-[15px]">
                      {section.paragraphsBeforeList?.map((paragraph, pIdx) => (
                        <p key={`before-${pIdx}`}>{paragraph}</p>
                      ))}

                      {section.bulletItems && section.bulletItems.length > 0 && (
                        <ul className="grid grid-cols-1 gap-2.5 rounded-lg border border-slate-200/80 bg-concrete p-4 sm:grid-cols-2 sm:p-5">
                          {section.bulletItems.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm font-medium leading-snug text-navy-900"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.paragraphsAfterList?.map((paragraph, pIdx) => (
                        <p key={`after-${pIdx}`}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Executive Signature Block */}
            <div className="mt-8 rounded-xl border border-navy-900/10 bg-navy-900 px-6 py-5 text-white shadow-md sm:px-7">
              <div className="font-heading text-base font-extrabold tracking-wide text-white sm:text-lg">
                {ceo.name}
              </div>
              <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                <em className="not-italic text-safety-orange font-semibold">
                  {ceo.title}
                </em>{" "}
                &mdash; {COMPANY_INFO.legalName} ({COMPANY_INFO.rcNumber})
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
