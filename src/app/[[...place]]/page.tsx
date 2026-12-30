import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlainEnquiry } from "../../components/PlainEnquiry";
import { PLACES, pathOf, placeAt, type Place } from "../../lib/places";
import { DIVISIONS } from "../../lib/ruhvion-data";
import {
  buildCapabilityJsonLd,
  buildDivisionJsonLd,
  buildOrganizationJsonLd,
  buildPageJsonLd,
  buildPageMetadata,
} from "../../lib/seo";
import content from "../../world/content";
import { pageHtml } from "../../world/pages.js";

type Props = { params: Promise<{ place?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PLACES.map((place) => ({ place: place.path.split("/").filter(Boolean) }));
}

async function find({ params }: Props): Promise<Place> {
  const place = placeAt(`/${((await params).place ?? []).join("/")}`);
  return place ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const place = await find(props);
  const metadata = buildPageMetadata(place);
  const images = [{ url: "/images/ruhvion-building.jpg", width: 1200, height: 630, alt: "The reception of Ruhvion Groups" }];
  return {
    ...metadata,
    // The first page keeps the full company title without a second suffix.
    ...(place.key === "hall" ? { title: { absolute: "RUHVION Groups | Holdings, Software & Digital Growth" } } : {}),
    openGraph: { ...metadata.openGraph, images },
    twitter: { ...metadata.twitter, images },
    // Samples stay out of search engines until the real content is ready.
    ...(["updates", "people"].includes(place.key) ? { robots: { index: false, follow: true } } : {}),
  };
}

function jsonLd(place: Place) {
  if (place.key === "hall") return buildOrganizationJsonLd();
  for (const division of DIVISIONS) {
    if (place.path === division.slug) return buildDivisionJsonLd(division);
    const row = division.scopeMatrix.find((_, index) => place.path === pathOf(place.key) && place.path.startsWith(`${division.slug}/`) && place.key.endsWith(String(index + 1)));
    if (row) return buildCapabilityJsonLd(division, row);
  }
  const type = place.key === "about" ? "AboutPage" : place.key === "enquire" ? "ContactPage" : "CollectionPage";
  return buildPageJsonLd({ type, name: place.title, description: place.description, path: place.path });
}

function PlaceList({ places }: { places: Place[] }) {
  return (
    <ul className="ln">
      {places.map((place) => (
        <li key={place.key}>
          <a href={place.path}>{place.title}</a>
        </li>
      ))}
    </ul>
  );
}

const inRoom = (room: string) => PLACES.filter((place) => new RegExp(`^${room}\\d+$`).test(place.key));

function Room({ place }: { place: Place }) {
  if (place.key === "hall")
    return (
      <>
        <h1>Ruhvion Groups</h1>
        <p>{content.tagline}</p>
        <h2>Three divisions</h2>
        <PlaceList places={PLACES.filter((p) => ["holdings", "tech", "media"].includes(p.key))} />
        <h2>Reception</h2>
        <PlaceList
          places={PLACES.filter((p) => ["board", "about", "updates", "people", "products", "enquire", "security"].includes(p.key))}
        />
      </>
    );
  if (place.key === "security")
    return (
      <>
        <h1>{place.title}</h1>
        <p>{place.description}</p>
        <PlaceList places={inRoom("security")} />
      </>
    );
  const room = place.key as keyof typeof content.rooms;
  return (
    <>
      <h1>{place.title}</h1>
      <p>
        <b>{content.rooms[room].headline}</b>
      </p>
      <p>{content.sum[room]}</p>
      <h2>Services</h2>
      <PlaceList places={inRoom(room)} />
      <h2>How we work, step by step</h2>
      <ol className="hw">
        {content.how[room].map(([title, detail]) => (
          <li key={title}>
            <b>{title}</b>
            {detail}
          </li>
        ))}
      </ol>
      <h2>Common questions</h2>
      <div className="fq">
        {content.faq[room].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}

export default async function PlacePage(props: Props) {
  const place = await find(props);
  const isRoom = ["hall", "tech", "media", "holdings", "security"].includes(place.key);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(place)).replace(/</g, "\\u003c") }}
      />
      {place.key === "enquire" ? (
        <>
          <h1>{place.title}</h1>
          <p>{place.description}</p>
          <PlainEnquiry />
        </>
      ) : isRoom ? (
        <Room place={place} />
      ) : (
        <div dangerouslySetInnerHTML={{ __html: pageHtml(place.key) }} />
      )}
    </>
  );
}
