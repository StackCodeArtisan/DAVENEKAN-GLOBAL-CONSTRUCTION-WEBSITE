"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Calculator,
  HardHat,
  KeyRound,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { EXECUTION_STEPS } from "@/data/company";

const STEP_ICONS = [Compass, Calculator, HardHat, KeyRound];

export function Process() {
  return (
    <section
      id="process"
      className="bg-architectural-grid-dark relative overflow-hidden bg-navy-900 py-20 text-white lg:py-28"
    >
      {/* Subtle Top Structural Accent */}
      <div
        className="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-structural-blue via-action-orange to-structural-blue"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-safety-orange">
            <span className="h-0.5 w-6 bg-safety-orange" />
            <span>Why Choose Us &bull; Execution Methodology</span>
            <span className="h-0.5 w-6 bg-safety-orange" />
          </div>
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            From Architectural Concept to Turnkey Handover
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Our structured 4-phase engineering delivery framework eliminates
            guesswork, protects your budget, and guarantees verifiable structural
            quality at every milestone.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="relative mt-16">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            className="pointer-events-none absolute top-9 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-action-orange/30 via-action-orange to-action-orange/30 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EXECUTION_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-navy-800/80 p-6 backdrop-blur-xs transition-all duration-300 hover:border-safety-orange/60 hover:bg-navy-800"
                >
                  <div>
                    {/* Step Node */}
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-lg border border-safety-orange/40 bg-navy-950 text-safety-orange shadow-lg shadow-black/25 transition-colors group-hover:bg-action-orange group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-heading text-4xl font-extrabold text-white/10 transition-colors group-hover:text-safety-orange/30">
                        {item.step}
                      </span>
                    </div>

                    <div className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-safety-orange">
                      Step {item.step} &bull; {item.subtitle}
                    </div>
                    <h3 className="mt-1.5 font-heading text-lg font-extrabold leading-snug text-white">
                      {item.step}. {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-safety-orange" />
                    <span>{item.deliverable}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Conversion Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-xl border border-white/15 bg-gradient-to-r from-structural-blue/40 via-navy-800 to-navy-800 p-6 sm:flex-row sm:p-8">
          <div>
            <p className="font-heading text-lg font-extrabold text-white sm:text-xl">
              Planning a Commercial, Residential, or Civil Project in Nigeria?
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Speak directly with our engineering desk for site assessment,
              architectural drafting, and itemized cost planning.
            </p>
          </div>
          <Link
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-action-orange px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-action-orange/25 transition-all hover:bg-safety-orange"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
