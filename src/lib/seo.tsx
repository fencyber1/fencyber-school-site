export const SITE_URL = "https://example.com";
export const SITE_NAME = "Your School Name";
export const SITE_SHORT_NAME = "YSN";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const PHONE_MAIN = "+233 XX XXX XXXX";
export const PHONE_DISPLAY = "+233 XX XXX XXXX";
export const SITE_EMAIL = "info@yourschool.com";
export const MOTTO = "Your School Motto Goes Here";
export const ADDRESS_SHORT = "Your School Address, City, Ghana";
export const ADDRESS_LOCALITY = "Accra";
export const MAPS_URL = "https://www.openstreetmap.org/#map=13/5.6037/-0.1870";
// OpenStreetMap embed centred on Accra with no marker.
export const MAP_EMBED_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=-0.3000%2C5.5300%2C-0.0700%2C5.6700&layer=mapnik";
export const HOURS_SHORT = "Mon–Fri · 8:00am–4:00pm · Sat–Sun Closed";

export function pageUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function seoPage(opts: { title: string; description: string; path: string }) {
  const url = pageUrl(opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: String(OG_IMAGE_WIDTH) },
      { property: "og:image:height", content: String(OG_IMAGE_HEIGHT) },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: SITE_NAME },
      { property: "og:locale", content: "en_GH" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "theme-color", content: "#041a36" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const schoolSchema = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SITE_NAME,
  slogan: MOTTO,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: OG_IMAGE,
  email: SITE_EMAIL,
  telephone: PHONE_MAIN,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS_SHORT,
    addressLocality: ADDRESS_LOCALITY,
    addressCountry: "GH",
  },
  location: [
    {
      "@type": "Place",
      name: SITE_NAME,
      address: {
        "@type": "PostalAddress",
        streetAddress: ADDRESS_SHORT,
        addressLocality: ADDRESS_LOCALITY,
        addressCountry: "GH",
      },
      telephone: PHONE_MAIN,
    },
  ],
  openingHours: "Mo-Fr 08:00-16:00",
  sameAs: [] as string[],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What ages do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We welcome children from 18 months to 15 years, from Creche to JHS, and we are happy to help with class placement.",
      },
    },
    {
      "@type": "Question",
      name: "How do I apply for admission?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Admission forms are collected from the school premises. Submit the completed form with your child's birth certificate and health/immunization cards, then book a school visit.",
      },
    },
    {
      "@type": "Question",
      name: "Can I tour the campus before enrolling?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Appointments may be booked in advance and we will arrange a weekday visit.",
      },
    },
    {
      "@type": "Question",
      name: "What are the school hours?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "School runs Monday to Friday, 8:00 a.m. to 4:00 p.m. Saturday and Sunday are closed.",
      },
    },
    {
      "@type": "Question",
      name: "How are fees structured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Registration is paid once per child, and tuition is charged each term. The school year has three terms. Contact the administrator for the current fee schedule.",
      },
    },
    {
      "@type": "Question",
      name: "Where is the school located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our school is located at Your School Address, City, Ghana.",
      },
    },
  ],
};

const breadcrumbLabels: Record<string, string> = {
  "/about": "About",
  "/programs": "Programs & Curriculum",
  "/admissions": "Admissions",
  "/campus": "Campus & Facilities",
  "/team": "Meet the Team",
  "/gallery": "Photo Gallery",
  "/tour": "School Tour",
  "/contact": "Contact Admissions",
};

export function breadcrumbSchema(pathname: string) {
  const label = breadcrumbLabels[pathname];
  if (!label) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: pageUrl("/") },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl(pathname) },
    ],
  };
}
