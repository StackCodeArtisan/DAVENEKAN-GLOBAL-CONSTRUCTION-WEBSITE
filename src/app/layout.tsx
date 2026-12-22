import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#061E3D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://davenekanglobal.com"
  ),
  title:
    "Dave Nekan Global Construction Nigeria Limited | Civil, Structural & Architectural Engineering",
  description:
    "DAVE NEKAN GLOBAL CONSTRUCTION NIGERIA LIMITED (RC: 9694392). You Dream It, We Build It. Premier architectural design, civil & structural engineering, building contracting, and budget-focused construction management across Lagos, Abeokuta, and Ijebu.",
  keywords: [
    "Dave Nekan Global Construction",
    "Construction Company in Nigeria",
    "Civil Engineering Lagos",
    "Structural Engineering Ogun State",
    "Architectural Design Nigeria",
    "Building Contracting Ikotun Lagos",
    "Construction Management Abeokuta",
    "Infrastructure Construction Ijebu Igbo",
    "RC 9694392",
  ],
  authors: [{ name: "Dave Nekan Global Construction Nigeria Limited" }],
  openGraph: {
    title:
      "Dave Nekan Global Construction Nigeria Limited — You Dream It, We Build It.",
    description:
      "Building with excellence, where quality construction meets lasting results. Serving Lagos, Abeokuta, and Ijebu with certified civil, structural, and architectural engineering.",
    type: "website",
    locale: "en_NG",
    siteName: "Dave Nekan Global Construction Nigeria Limited",
    images: [
      {
        url: "/images/hero-construction.jpg",
        width: 1200,
        height: 630,
        alt: "Dave Nekan Global Construction Nigeria Limited",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dave Nekan Global Construction Nigeria Limited (RC: 9694392)",
    description:
      "You Dream It, We Build It. Premier civil, structural, and architectural engineering across Nigeria.",
    images: ["/images/hero-construction.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-safety-orange/20 selection:text-navy-900">
        {children}
      </body>
    </html>
  );
}
