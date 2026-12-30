import type { Metadata } from "next";
import {
  DIVISIONS,
  SITE_CONFIG,
  getCapabilitySlug,
  getCaseStudySlug,
  type CaseStudy,
  type DivisionDetail,
  type ScopeRow,
} from "./ruhvion-data";

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;
  const fullTitle = `${title} | RUHVION Groups`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: "RUHVION Groups",
      title: fullTitle,
      description,
      images: [
        {
          url: "/images/ruhvion-og.png",
          width: 1200,
          height: 630,
          alt: `${title} - RUHVION Groups`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/ruhvion-og.png"],
    },
  };
}

export function buildPageJsonLd({
  type,
  name,
  description,
  path,
}: {
  type: "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  const pageUrl = `${SITE_CONFIG.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
        about: { "@id": `${SITE_CONFIG.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "RUHVION",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildOrganizationJsonLd() {
  const envLinks = (process.env.NEXT_PUBLIC_SOCIAL_LINKS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const sameAs = Array.from(
    new Set([...SITE_CONFIG.socialLinks, ...envLinks])
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: "RUHVION Groups",
        alternateName: "RUHVION",
        url: SITE_CONFIG.url,
        ...(sameAs.length > 0 ? { sameAs } : {}),
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.url}/images/ruhvion-logo.png`,
          width: 614,
          height: 614,
        },
        description:
          "RUHVION Groups brings together holdings, software, and digital growth divisions.",
        email: SITE_CONFIG.contactEmail,
        telephone: `+${SITE_CONFIG.whatsappNumber}`,
        areaServed: ["United Arab Emirates", "India"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "business enquiries",
          telephone: `+${SITE_CONFIG.whatsappNumber}`,
          email: SITE_CONFIG.contactEmail,
          availableLanguage: ["English"],
        },
        knowsAbout: [
          "Venture stewardship",
          "Tech consultation",
          "Software engineering",
          "UI/UX design",
          "Agile, Scrum, and Kanban delivery",
          "Data analysis",
          "Modern SEO (Search Every Optimization)",
          "Media promotion, design, video editing, and social media",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "RUHVION Groups Divisions",
          itemListElement: DIVISIONS.map((div, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: div.name,
              description: div.directAnswer,
              url: `${SITE_CONFIG.url}${div.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: "RUHVION Groups",
        alternateName: "RUHVION",
        description:
          "Venture stewardship, SaaS and AI automation, and digital growth services.",
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
    ],
  };
}

export function buildDivisionJsonLd(division: DivisionDetail) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_CONFIG.url}${division.slug}#service`,
        name: division.name,
        serviceType: division.subtitle,
        description: division.directAnswer,
        url: `${SITE_CONFIG.url}${division.slug}`,
        provider: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "RUHVION",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: division.name,
            item: `${SITE_CONFIG.url}${division.slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: division.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildCapabilityJsonLd(
  division: DivisionDetail,
  capability: ScopeRow
) {
  const slug = getCapabilitySlug(capability.capability);
  const pageUrl = `${SITE_CONFIG.url}${division.slug}/${slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: capability.capability,
        serviceType: division.name,
        description: capability.deliverable,
        url: pageUrl,
        areaServed: ["United Arab Emirates", "India"],
        provider: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "RUHVION",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: division.name,
            item: `${SITE_CONFIG.url}${division.slug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: capability.capability,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildCaseStudyJsonLd(study: CaseStudy) {
  const slug = getCaseStudySlug(study.title);
  const pageUrl = `${SITE_CONFIG.url}/work/${slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: study.title,
        description: study.outcome,
        url: pageUrl,
        author: { "@id": `${SITE_CONFIG.url}/#organization` },
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "RUHVION",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${SITE_CONFIG.url}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
