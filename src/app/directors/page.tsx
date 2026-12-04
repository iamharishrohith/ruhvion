import type { Metadata } from "next";
import React from "react";
import { DirectorsPageView } from "@/components/DirectorsPageView";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

const directorsUrl = `${SITE_CONFIG.url}/directors`;

export const metadata: Metadata = {
  title: "Directors — Board of Directors & Shareholders",
  description:
    "RUHVION Directors governance structure placeholders for Board of Directors and Shareholders. All individual profiles remain Coming Soon.",
  alternates: { canonical: directorsUrl },
};

function buildDirectorsPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${directorsUrl}#webpage`,
        url: directorsUrl,
        name: "Directors | RUHVION",
        description:
          "Planned governance role structure for RUHVION Board of Directors and Shareholders.",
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
            name: "Directors",
            item: directorsUrl,
          },
        ],
      },
    ],
  };
}

export default function DirectorsPage() {
  const jsonLd = buildDirectorsPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DirectorsPageView />
    </>
  );
}
