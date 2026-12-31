import type { Metadata } from "next";
import React from "react";
import { DivisionDetailView } from "@/components/DivisionDetailView";
import { getDivisionById, SITE_CONFIG } from "@/lib/ruhvion-data";

const division = getDivisionById("holdings");

export const metadata: Metadata = {
  title: division.name,
  description: division.directAnswer,
  alternates: { canonical: `${SITE_CONFIG.url}${division.slug}` },
};

export default function HoldingsPage() {
  return <DivisionDetailView division={division} />;
}
