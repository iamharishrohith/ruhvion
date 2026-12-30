// Every place in the building and its web address. The 3D view and the text pages both use this list.
import { DIVISIONS, getCapabilitySlug, type DivisionId } from "./ruhvion-data";

export interface Place {
  key: string;
  path: string;
  title: string;
  description: string;
}

const ROOM_KEY: Record<DivisionId, string> = { holdings: "holdings", systems: "tech", growth: "media" };
const ROOM_TITLE: Record<DivisionId, string> = {
  holdings: "Holdings",
  systems: "Technology",
  growth: "Media & Promotion",
};

const rooms: Place[] = DIVISIONS.flatMap((division) => [
  {
    key: ROOM_KEY[division.id],
    path: division.slug,
    title: ROOM_TITLE[division.id],
    description: division.summary,
  },
  ...division.scopeMatrix.map((row, index) => ({
    key: `${ROOM_KEY[division.id]}${index + 1}`,
    path: `${division.slug}/${getCapabilitySlug(row.capability)}`,
    title: row.capability.replace(/ \(.*/, ""),
    description: `${row.deliverable}.`,
  })),
]);

export const PLACES: Place[] = [
  {
    key: "hall",
    path: "/",
    title: "Holdings, Software & Digital Growth",
    description:
      "Walk through the Ruhvion Groups building: holdings, technology, and media and promotion under one roof.",
  },
  {
    key: "board",
    path: "/services",
    title: "Our services",
    description: "All 16 services of Ruhvion Groups in technology, media and promotion, and holdings.",
  },
  {
    key: "about",
    path: "/about",
    title: "About Ruhvion",
    description: "What the name Ruhvion means, how the group works, and where it works: the United Arab Emirates and India.",
  },
  {
    key: "updates",
    path: "/work",
    title: "Work and updates",
    description: "Finished projects, news and blog posts from Ruhvion Groups.",
  },
  {
    key: "people",
    path: "/people",
    title: "The people",
    description: "The people who lead Ruhvion Groups and its three divisions.",
  },
  {
    key: "products",
    path: "/products",
    title: "Products",
    description: "Mobile apps, business software and digital tools from Ruhvion Groups. Ask for early access.",
  },
  {
    key: "enquire",
    path: "/contact",
    title: "Enquire",
    description: "Tell Ruhvion Groups what you need in three short questions. We reply within 4 business hours.",
  },
  ...rooms,
  {
    key: "security",
    path: "/security",
    title: "Security room",
    description: "Privacy policy, terms of service, and how to report a security problem to Ruhvion Groups.",
  },
  {
    key: "security1",
    path: "/legal/privacy",
    title: "Privacy Policy",
    description: "What Ruhvion Groups collects, why, and how to have it deleted.",
  },
  {
    key: "security2",
    path: "/legal/terms",
    title: "Terms of Service",
    description: "The rules for using the Ruhvion Groups website and starting work with us.",
  },
  {
    key: "security3",
    path: "/security/report",
    title: "Report a security problem",
    description: "How to tell Ruhvion Groups about a security problem on this website.",
  },
];

const byKey = new Map(PLACES.map((place) => [place.key, place]));
const byPath = new Map(PLACES.map((place) => [place.path, place]));

export const placeAt = (path: string) => byPath.get(path.length > 1 ? path.replace(/\/+$/, "") : path);
export const keyOf = (path: string) => placeAt(path)?.key ?? null;
export const pathOf = (key: string) => byKey.get(key)?.path ?? "/";
export const titleOf = (key: string) =>
  key === "hall"
    ? "RUHVION Groups | Holdings, Software & Digital Growth"
    : `${byKey.get(key)?.title ?? "Ruhvion"} | RUHVION Groups`;
