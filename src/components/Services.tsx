"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Landmark,
  Columns3,
  ClipboardCheck,
  Building2,
  Route,
  HardHat,
  Layers,
  Calculator,
  Truck,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import {
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/company";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceItem["iconName"], LucideIcon> = {
  Compass,
  Landmark,
  Columns3,
  ClipboardCheck,
  Building2,
  Route,
  HardHat,
  Layers,
  Calculator,
  Truck,
};

const SERVICE_FILTERS: ("All" | ServiceCategory)[] = [
  "All",
  "Design & Engineering",
  "Construction & Execution",
  "Management & Supply",
];

export function Services() {
  const [activeFilter, setActiveFilter] = useState<"All" | ServiceCategory>(
    "All"
  );

  const filteredServices =
    activeFilter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeFilter);

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="bg-architectural-grid relative border-y border-slate-200 bg-concrete py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-action-orange">
              <span className="h-0.5 w-8 bg-action-orange" />
              <span>10 Integrated Engineering Capabilities</span>
            </div>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Comprehensive Construction &amp; Civil Engineering Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              From initial architectural conceptualization and structural
              engineering to heavy civil works, site supervision, and certified
              material supply — every discipline under one accountable roof.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter engineering services by category"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === "All"
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(category)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-action-orange",
                    isActive
                      ? "border-navy-900 bg-navy-900 text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-navy-900/40 hover:text-navy-900"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 text-[10px]",
                      isActive
                        ? "bg-action-orange text-white"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 10-Card Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-navy-900/10"
              >
                {/* Animated Safety Orange Top Border Accent */}
                <div
                  className="absolute top-0 right-0 left-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-action-orange to-safety-orange transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-structural-blue/15 bg-structural-blue/5 text-structural-blue transition-colors duration-300 group-hover:border-action-orange group-hover:bg-action-orange group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-right">
                      <span className="font-heading text-xs font-extrabold tracking-widest text-slate-300 transition-colors group-hover:text-action-orange">
                        {service.number}
                      </span>
                      <div className="mt-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                        {service.category}
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-extrabold text-navy-900 transition-colors group-hover:text-structural-blue">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  {/* Key Deliverables List */}
                  <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-action-orange" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-structural-blue transition-colors hover:text-action-orange focus:outline-none focus-visible:underline"
                  >
                    <span>Speak With Our Engineers</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
