import { imagePaths, siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

export function LocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: siteConfig.name,
    image: `${siteUrl}${imagePaths.storefront}`,
    url: siteUrl,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "19/5 ถนนหลังเมือง",
      addressLocality: "ในเมือง",
      addressRegion: "ขอนแก่น",
      postalCode: "40000",
      addressCountry: "TH",
    },
    areaServed: "ขอนแก่น",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:30",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "08:30",
        closes: "15:30",
      },
    ],
    sameAs: [siteConfig.line.href, siteConfig.mapUrl],
    makesOffer: [
      "จำหน่ายจักรเย็บผ้าใหม่",
      "จำหน่ายจักรเย็บผ้ามือสอง",
      "บริการซ่อมจักรเย็บผ้า",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
