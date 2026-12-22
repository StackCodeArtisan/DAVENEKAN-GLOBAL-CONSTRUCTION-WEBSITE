"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/company";
import { cn } from "@/lib/utils";

function FacebookIcon({ className }: { className?: string }) {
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

function InstagramIcon({ className }: { className?: string }) {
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

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim Top Utility Bar */}
      <div className="bg-navy-900 text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-safety-orange" />
              {COMPANY_INFO.rcNumber}
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:inline-block" />
            <div className="flex items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-safety-orange"
              >
                <Phone className="h-3.5 w-3.5 text-safety-orange" />
                <span>{COMPANY_INFO.phones.primary[0]}</span>
              </a>
              <span className="hidden text-white/30 sm:inline">|</span>
              <a
                href={`tel:${COMPANY_INFO.phones.primary[1]}`}
                className="hidden transition-colors hover:text-safety-orange sm:inline"
              >
                {COMPANY_INFO.phones.primary[1]}
              </a>
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-safety-orange"
            >
              <Mail className="h-3.5 w-3.5 text-safety-orange" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="h-3 w-px bg-white/20" />
            <div className="flex items-center gap-2.5">
              <a
                href={COMPANY_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Facebook: ${COMPANY_INFO.social.facebook.label}`}
                className="rounded p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={COMPANY_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram: ${COMPANY_INFO.social.instagram.label}`}
                className="rounded p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={COMPANY_INFO.phones.whatsappPrefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp: ${COMPANY_INFO.phones.whatsappDisplay}`}
                className="rounded p-1 text-slate-300 transition-colors hover:bg-white/10 hover:text-[#25D366]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "w-full border-b transition-all duration-300",
          scrolled
            ? "border-slate-200/80 bg-white/95 shadow-md shadow-navy-900/5 backdrop-blur-md"
            : "border-slate-200 bg-white"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="#home"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2 rounded-md"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src={COMPANY_INFO.logo}
                alt="Dave Nekan Global Construction Nigeria Limited Logo"
                fill
                sizes="56px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-base font-extrabold leading-tight tracking-tight text-navy-900 sm:text-lg">
                DAVE <span className="text-action-orange">NEKAN</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-structural-blue sm:text-[11px]">
                Global Construction Nig. Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-md px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className="hidden items-center gap-2 rounded-md bg-action-orange px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-action-orange/25 transition-all hover:bg-safety-orange hover:shadow-md hover:shadow-action-orange/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2 sm:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-navy-900 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex flex-col">
                  <span className="font-heading text-base font-extrabold text-navy-900">
                    DAVE <span className="text-action-orange">NEKAN</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    {COMPANY_INFO.rcNumber}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
                <div className="flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-concrete hover:text-action-orange"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  ))}
                </div>

                <div className="mt-8 space-y-4 border-t border-slate-200 pt-6">
                  <Link
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-action-orange px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-safety-orange"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <div className="space-y-2 text-xs text-slate-600">
                    <a
                      href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                      className="flex items-center gap-2 font-medium text-navy-900 hover:text-action-orange"
                    >
                      <Phone className="h-3.5 w-3.5 text-action-orange" />
                      {COMPANY_INFO.phones.primary.join(" | ")}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="flex items-center gap-2 font-medium text-navy-900 hover:text-action-orange"
                    >
                      <Mail className="h-3.5 w-3.5 text-action-orange" />
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
