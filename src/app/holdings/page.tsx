import type { Metadata } from "next";
import React from "react";
import { HoldingsPageView } from "@/components/HoldingsPageView";
import { SITE_CONFIG } from "@/lib/ruhvion-data";

const holdingsUrl = `${SITE_CONFIG.url}/holdings`;

export const metadata: Metadata = {
  title: "Ruhvion Holdings",
  description:
    "Ruhvion Holdings provides corporate direction, business development, strategic partnerships, and group-level coordination across RUHVION.",
  alternates: { canonical: holdingsUrl },
};

function buildHoldingsPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${holdingsUrl}#webpage`,
        url: holdingsUrl,
        name: "Ruhvion Holdings | RUHVION",
        description:
          "Group-level corporate direction, business development, partnerships, and coordination within RUHVION.",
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
            name: "Ruhvion Holdings",
            item: holdingsUrl,
          },
        ],
      },
    ],
  };
}

export default function HoldingsPage() {
  const jsonLd = buildHoldingsPageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HoldingsPageView />
    </>
  );
}
