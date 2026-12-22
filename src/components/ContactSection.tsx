"use client";

import { motion } from "framer-motion";
import {
  PhoneCall,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Building2,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, OFFICES } from "@/data/company";

export function ContactSection() {
  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    "Project Consultation Inquiry — Dave Nekan Global Construction"
  )}`;

  return (
    <section
      id="contact"
      className="bg-architectural-grid relative border-t border-slate-200 bg-concrete py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-action-orange">
            <span className="h-0.5 w-8 bg-action-orange" />
            <span>Direct Contact &amp; Office Directory</span>
          </div>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Speak Directly With Our Engineering Desk
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Reach our senior project managers and engineering team immediately
            via phone, WhatsApp, or email — or visit any of our three offices
            across Lagos and Ogun State.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Direct Contact Action Center (Call / WhatsApp / Email) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="bg-architectural-grid-dark relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-800 bg-navy-900 p-7 text-white shadow-2xl shadow-navy-900/15 sm:p-9 lg:p-10">
              {/* Top Safety-Orange Structural Accent */}
              <div
                className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-action-orange via-safety-orange to-structural-blue"
                aria-hidden="true"
              />

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-safety-orange" />
                  <span>Direct Client Engagement &bull; {COMPANY_INFO.rcNumber}</span>
                </div>

                <h3 className="mt-5 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Ready to Build? Connect With Us Instantly.
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Skip lengthy questionnaires. Call our engineers directly for
                  immediate guidance, send architectural drawings or site photos
                  over WhatsApp, or email your project brief for a structured
                  proposal.
                </p>

                {/* Primary 3 Direct Contact Buttons */}
                <div className="mt-8 space-y-4">
                  {/* 1. Prominent Call Us Button */}
                  <div className="rounded-xl border border-white/15 bg-navy-800/80 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-action-orange text-white shadow-md shadow-action-orange/30">
                          <PhoneCall className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-safety-orange">
                            Direct Phone Lines
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-heading text-lg font-extrabold text-white">
                            <a
                              href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                              className="transition-colors hover:text-safety-orange"
                            >
                              {COMPANY_INFO.phones.primary[0]}
                            </a>
                            <span className="text-white/30">|</span>
                            <a
                              href={`tel:${COMPANY_INFO.phones.primary[1]}`}
                              className="transition-colors hover:text-safety-orange"
                            >
                              {COMPANY_INFO.phones.primary[1]}
                            </a>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-300">
                            Speak directly with our construction &amp; civil
                            engineering desk
                          </p>
                        </div>
                      </div>

                      <a
                        href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-action-orange px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-action-orange/30 transition-all hover:bg-safety-orange focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                      >
                        <PhoneCall className="h-4 w-4" />
                        <span>Call Us</span>
                      </a>
                    </div>
                  </div>

                  {/* 2. Prominent WhatsApp Us Button */}
                  <div className="rounded-xl border border-[#25D366]/35 bg-[#25D366]/10 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white shadow-md shadow-[#25D366]/30">
                          <MessageCircle className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4ade80]">
                            Instant WhatsApp Consultation
                          </div>
                          <div className="mt-0.5 font-heading text-lg font-extrabold text-white">
                            {COMPANY_INFO.phones.whatsappDisplay}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-200">
                            Chat directly &amp; share land surveys, site photos,
                            or architectural plans
                          </p>
                        </div>
                      </div>

                      <a
                        href={COMPANY_INFO.phones.whatsappPrefilledUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-navy-950 shadow-lg shadow-[#25D366]/25 transition-all hover:bg-[#2be06f] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>WhatsApp Us</span>
                      </a>
                    </div>
                  </div>

                  {/* 3. Prominent Email Us Button */}
                  <div className="rounded-xl border border-white/15 bg-navy-800/80 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-structural-blue text-white shadow-md">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                            Official Corporate Email
                          </div>
                          <div className="mt-0.5 break-words font-heading text-sm font-extrabold text-white sm:text-base lg:text-lg">
                            {COMPANY_INFO.email}
                          </div>
                          <p className="mt-0.5 text-xs text-slate-300">
                            Send BOQs, tender invitations, and architectural
                            documentation
                          </p>
                        </div>
                      </div>

                      <a
                        href={mailtoHref}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-navy-900 shadow-md transition-all hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                      >
                        <Mail className="h-4 w-4 text-structural-blue" />
                        <span>Email Us</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Assurance Bar */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-safety-orange" />
                  <span>Fast response for Lagos, Ogun &amp; Diaspora clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-safety-orange" />
                  <span>Mon &ndash; Sat: 8:00 AM &ndash; 6:00 PM WAT</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — 3 Strategic Branch Office Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-navy-900/5 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-structural-blue/10 text-structural-blue">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-navy-900">
                        Our 3 Office Branches
                      </h3>
                      <p className="text-xs text-slate-500">
                        Walk-in engineering consultations welcome
                      </p>
                    </div>
                  </div>
                  <span className="rounded bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Lagos &amp; Ogun
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {OFFICES.map((office, index) => (
                    <div
                      key={office.id}
                      className="group rounded-xl border border-slate-200 bg-concrete p-5 transition-all hover:border-action-orange/60 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-heading text-base font-extrabold text-navy-900">
                          <span className="flex h-6 w-6 items-center justify-center rounded bg-action-orange/15 text-xs font-extrabold text-action-orange">
                            0{index + 1}
                          </span>
                          {office.name}
                        </span>
                        <span className="rounded bg-structural-blue/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-structural-blue">
                          {office.badge}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                        <p className="text-sm leading-relaxed text-slate-700">
                          {office.address}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                          <Clock className="h-3.5 w-3.5 text-structural-blue" />
                          {office.hours}
                        </span>
                        <a
                          href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                          className="inline-flex items-center gap-1 font-bold text-structural-blue transition-colors hover:text-action-orange"
                        >
                          <span>Call Branch</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Social Profiles Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-concrete px-4 py-3 text-xs">
                <span className="font-bold text-navy-900">
                  Official Social Channels:
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_INFO.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-structural-blue hover:text-action-orange"
                  >
                    Facebook: {COMPANY_INFO.social.facebook.label}
                  </a>
                  <span className="text-slate-300">|</span>
                  <a
                    href={COMPANY_INFO.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-structural-blue hover:text-action-orange"
                  >
                    IG: {COMPANY_INFO.social.instagram.label}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
