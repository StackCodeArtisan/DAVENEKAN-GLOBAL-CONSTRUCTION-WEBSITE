import { HomeClient } from "@/components/HomeClient";
import { COMPANY_INFO, OFFICES } from "@/data/company";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: COMPANY_INFO.legalName,
    slogan: COMPANY_INFO.taglines.primary,
    description: COMPANY_INFO.taglines.secondary,
    email: COMPANY_INFO.email,
    telephone: `+234${COMPANY_INFO.phones.primary[0].slice(1)}`,
    founder: {
      "@type": "Person",
      name: COMPANY_INFO.ceo.displayName,
      jobTitle: COMPANY_INFO.ceo.title,
    },
    areaServed: ["Lagos State", "Ogun State", "Nigeria"],
    address: OFFICES.map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressRegion: office.region,
      addressCountry: "NG",
    })),
    sameAs: [
      COMPANY_INFO.social.facebook.url,
      COMPANY_INFO.social.instagram.url,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
