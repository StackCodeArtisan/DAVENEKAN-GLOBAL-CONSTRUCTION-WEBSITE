"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function WhatsAppButton() {
  return (
    <a
      href={COMPANY_INFO.phones.whatsappPrefilledUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dave Nekan Global Construction on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-xl shadow-[#25D366]/35 transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 opacity-75"
          aria-hidden="true"
        />
        <MessageCircle className="relative h-6 w-6 fill-current" />
      </span>
      <span className="hidden text-xs font-extrabold tracking-wide uppercase sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
