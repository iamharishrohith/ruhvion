// The words the 3D view and the text pages share, taken from the one list of company data.
import { ACRONYM_DOCTRINE, SITE_CONFIG, getDivisionById, type DivisionId } from "../lib/ruhvion-data";

const ROOMS = { tech: "systems", media: "growth", holdings: "holdings" } as const satisfies Record<string, DivisionId>;
type Room = keyof typeof ROOMS;

function each<T>(pick: (room: Room) => T) {
  return { holdings: pick("holdings"), tech: pick("tech"), media: pick("media") };
}
const division = (room: Room) => getDivisionById(ROOMS[room]);

const content = {
  rooms: each((room) => ({
    name: division(room).name,
    headline: division(room).headline,
    steps: division(room).scopeMatrix.map((row) => ({
      t: row.capability,
      d: row.deliverable,
      e: row.engagement,
      c: row.cadence,
    })),
  })),
  how: each((room) => division(room).methodology.map((step) => [step.title, step.detail])),
  faq: each((room) => division(room).faqs.map((item) => [item.question, item.answer])),
  sum: each((room) => division(room).summary),
  doctrine: ACRONYM_DOCTRINE,
  tagline: SITE_CONFIG.tagline,
  email: SITE_CONFIG.contactEmail,
  wa: SITE_CONFIG.whatsappNumber,
  sla: SITE_CONFIG.responseSla,
  social: SITE_CONFIG.socialLinks.map((url) => [
    url.includes("instagram") ? "Instagram" : url.includes("facebook") ? "Facebook" : "X",
    url,
  ]),
};

export default content;
