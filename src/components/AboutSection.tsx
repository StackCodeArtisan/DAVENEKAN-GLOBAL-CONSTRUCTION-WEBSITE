"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, ArrowUpRight, Building } from "lucide-react";
import { COMPANY_INFO, CORE_VALUES } from "@/data/company";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Visual Column — Architectural Split Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-6"
          >
            {/* Architectural decorative border */}
            <div
              className="absolute -top-4 -left-4 hidden h-28 w-28 border-t-4 border-l-4 border-action-orange sm:block"
              aria-hidden="true"
            />
            <div
              className="absolute -right-4 -bottom-4 hidden h-32 w-32 bg-concrete border border-slate-border sm:block"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-navy-900 shadow-2xl shadow-navy-900/15">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-engineering.jpg"
                  alt="Dave Nekan Global Construction civil and structural engineers inspecting reinforced concrete columns and blueprints"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              </div>

              {/* Bottom Engineering Overlay Banner */}
              <div className="absolute right-0 bottom-0 left-0 flex flex-wrap items-center justify-between gap-3 p-5 text-white sm:p-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-safety-orange">
                    Field Precision &amp; Structural Integrity
                  </p>
                  <p className="mt-0.5 font-heading text-base font-bold sm:text-lg">
                    Reinforced Foundations to Executive Handover
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-navy-900/90 px-3 py-1.5 text-xs font-bold tracking-wider backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-safety-orange" />
                  {COMPANY_INFO.rcNumber}
                </span>
              </div>
            </div>

            {/* Floating Operational Footprint Pill */}
            <div className="mt-5 grid grid-cols-3 gap-3 sm:mt-6">
              {["Lagos State", "Abeokuta", "Ijebu Igbo"].map((hub) => (
                <div
                  key={hub}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-concrete px-3 py-3 text-center"
                >
                  <Building className="h-4 w-4 shrink-0 text-structural-blue" />
                  <span className="text-xs font-bold text-navy-900 sm:text-sm">
                    {hub}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-action-orange">
              <span className="h-0.5 w-8 bg-action-orange" />
              <span>About Dave Nekan Global Construction</span>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              Engineering Lasting Infrastructure With Uncompromising Discipline
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              <strong className="font-semibold text-navy-900">
                {COMPANY_INFO.legalName}
              </strong>{" "}
              ({COMPANY_INFO.rcNumber}) is a full-spectrum Nigerian construction
              and civil engineering firm built to international execution
              standards. From reinforced foundation engineering and structural
              framing to high-grade architectural finishing, we turn complex
              blueprints into enduring physical assets.
            </p>

            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Operating across strategic offices in{" "}
              <strong className="text-navy-900">
                Lagos, Abeokuta, and Ijebu Igbo
              </strong>
              , our engineers, project managers, and material supply logistics
              teams deliver seamless accountability for commercial, residential,
              and public-sector developments.
            </p>

            {/* 4 Core Value Pillars */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CORE_VALUES.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-slate-200 bg-concrete p-4 transition-colors hover:border-structural-blue/40 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-action-orange" />
                    <div>
                      <h3 className="font-heading text-sm font-bold text-navy-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#leadership"
                className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-structural-blue"
              >
                <span>Meet Our Leadership</span>
                <ArrowUpRight className="h-4 w-4 text-safety-orange" />
              </Link>
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:border-navy-900 hover:bg-concrete"
              >
                <span>View Representative Works</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
