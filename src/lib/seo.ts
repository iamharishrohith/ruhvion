import { DIVISIONS, SITE_CONFIG, type DivisionDetail } from "./ruhvion-data";

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: "RUHVION Groups",
        alternateName: "RUHVION",
        url: SITE_CONFIG.url,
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
