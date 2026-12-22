import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, OFFICES, SERVICES } from "@/data/company";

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

export function Footer() {
  return (
    <footer className="relative bg-navy-900 text-slate-300 border-t-4 border-action-orange">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo, RC, Bio, Socials */}
          <div className="lg:col-span-3">
            <Link href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white p-1 shadow-md">
                <Image
                  src={COMPANY_INFO.logo}
                  alt="Dave Nekan Global Construction Nigeria Limited Logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-heading text-base font-extrabold leading-tight text-white">
                  DAVE <span className="text-safety-orange">NEKAN</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300">
                  Global Construction
                </div>
              </div>
            </Link>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-xs font-bold tracking-wider text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-safety-orange" />
              {COMPANY_INFO.rcNumber}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              <strong className="text-white">
                {COMPANY_INFO.taglines.primary}
              </strong>{" "}
              {COMPANY_INFO.taglines.secondary} Delivering certified
              architectural, civil, and structural engineering across Nigeria.
            </p>

            {/* Social Links */}
            <div className="mt-6 space-y-2 text-xs">
              <a
                href={COMPANY_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded bg-white/10 text-safety-orange">
                  <FacebookIcon className="h-3.5 w-3.5" />
                </span>
                <span>{COMPANY_INFO.social.facebook.label}</span>
              </a>
              <a
                href={COMPANY_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded bg-white/10 text-safety-orange">
                  <InstagramIcon className="h-3.5 w-3.5" />
                </span>
                <span>{COMPANY_INFO.social.instagram.label}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-action-orange" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-safety-orange"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-safety-orange" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#process"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-safety-orange"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-safety-orange" />
                  <span>Our Process</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services (All 10) */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">
              Core Services
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-action-orange" />
            <ul className="mt-5 space-y-2 text-xs">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="#services"
                    className="inline-flex items-start gap-1.5 text-slate-300 transition-colors hover:text-white"
                  >
                    <span className="mt-0.5 font-bold text-safety-orange">
                      {service.number}.
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: All 3 Offices & Contact Numbers */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-white">
              Offices &amp; Direct Contacts
            </h3>
            <div className="mt-2 h-0.5 w-10 bg-action-orange" />

            <div className="mt-5 space-y-3.5 text-xs">
              {OFFICES.map((office) => (
                <div key={office.id} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety-orange" />
                  <div>
                    <span className="font-bold text-white">{office.name}:</span>{" "}
                    <span className="text-slate-300">{office.address}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-safety-orange" />
                <div className="flex flex-wrap gap-x-2 text-white font-semibold">
                  <a
                    href={`tel:${COMPANY_INFO.phones.primary[0]}`}
                    className="hover:text-safety-orange"
                  >
                    {COMPANY_INFO.phones.primary[0]}
                  </a>
                  <span className="text-white/30">|</span>
                  <a
                    href={`tel:${COMPANY_INFO.phones.primary[1]}`}
                    className="hover:text-safety-orange"
                  >
                    {COMPANY_INFO.phones.primary[1]}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={COMPANY_INFO.phones.whatsappPrefilledUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#25D366]"
                >
                  WhatsApp: {COMPANY_INFO.phones.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-safety-orange" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-white hover:text-safety-orange"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Credits Bar */}
      <div className="border-t border-white/10 bg-navy-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2.5 px-4 py-5 text-center text-xs text-slate-400 sm:px-6 lg:flex-row lg:text-left lg:px-8">
          <p>
            &copy; {COMPANY_INFO.copyrightYear} Dave Nekan Global Construction
            Nigeria Limited. All Rights Reserved. {COMPANY_INFO.rcNumber}.
          </p>
          <div className="flex flex-col items-center gap-1.5 text-slate-400 sm:flex-row sm:gap-3">
            <span className="text-slate-500">
              CEO: {COMPANY_INFO.ceo.displayName}
            </span>
            <span className="hidden text-white/20 sm:inline" aria-hidden="true">
              |
            </span>
            <p className="text-slate-400">
              Website Designed &amp; Developed by{" "}
              <a
                href="https://www.tesselix.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tesselix LTD (opens in a new tab)"
                className="font-semibold text-slate-200 underline-offset-4 transition-colors hover:text-safety-orange hover:underline focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                Tesselix LTD
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
