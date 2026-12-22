"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  MapPin,
  Layers,
  Clock,
} from "lucide-react";
import { COMPANY_INFO, HERO_TRUST_METRICS } from "@/data/company";

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    const frame = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setCount(start);
      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    const rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const METRIC_ICONS = [ShieldCheck, MapPin, Layers, Clock];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-7rem)] flex-col justify-between overflow-hidden bg-navy-950 text-white"
    >
      {/* Parallax Full-Bleed Background */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -top-12 -bottom-12"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-construction.jpg"
          alt="Modern commercial high-rise building under construction with tower crane"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Multi-stop Deep Corporate Navy Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/82 to-navy-900/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/45" />
        <div className="bg-architectural-grid-dark absolute inset-0 opacity-45" />
      </motion.div>

      {/* Architectural Accent Vertical Bar */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-action-orange via-safety-orange/60 to-transparent"
        aria-hidden="true"
      />

      {/* Hero Core Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-24 lg:pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-action-orange shadow-[0_0_8px_#FF6B00]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-100 sm:text-xs">
              {COMPANY_INFO.rcNumber} &bull; LAGOS | ABEOKUTA | IJEBU
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            You Dream It,{" "}
            <span className="relative inline-block text-safety-orange">
              We Build It.
              <span
                className="absolute -bottom-1.5 left-0 h-1.5 w-full rounded-full bg-action-orange/85"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-7 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl"
          >
            <strong className="font-semibold text-white">
              {COMPANY_INFO.taglines.secondary}
            </strong>{" "}
            Premier civil, structural, and architectural engineering across
            Nigeria.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="#services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-action-orange px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-action-orange/30 transition-all hover:bg-safety-orange hover:shadow-xl hover:shadow-action-orange/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Contact Our Engineers</span>
            </Link>
          </motion.div>

          {/* Subtle Legal Authority Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
          >
            <span>DAVE NEKAN GLOBAL CONSTRUCTION NIGERIA LIMITED</span>
            <span className="hidden h-1 w-1 rounded-full bg-safety-orange sm:inline-block" />
            <span>Certified Civil &amp; Structural Engineering Contractors</span>
          </motion.div>
        </div>
      </div>

      {/* Floating Bottom Trust Bar / Key Metrics */}
      <div className="relative z-10 border-t border-white/15 bg-navy-950/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-y-0 lg:px-8">
          {HERO_TRUST_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3 + idx * 0.08 }}
                className="flex items-start gap-3.5 px-4 py-5 sm:px-6 sm:py-6"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-safety-orange/30 bg-safety-orange/15 text-safety-orange">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-heading text-2xl font-extrabold leading-none text-white sm:text-3xl">
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-100">
                    {metric.label}
                  </div>
                  <p className="mt-0.5 hidden text-xs text-slate-400 sm:block">
                    {metric.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
