import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ShowBuilding } from "../components/ShowBuilding";
import { World } from "../components/World";
import { PLACES } from "../lib/places";
import { SITE_CONFIG } from "../lib/ruhvion-data";
import { LOGO } from "../world/shell";

export const viewport: Viewport = {
  themeColor: "#f1ece0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: { default: "RUHVION Groups | Holdings, Software & Digital Growth", template: "%s | RUHVION Groups" },
  applicationName: "RUHVION Groups",
  creator: "RUHVION Groups",
  publisher: "RUHVION Groups",
};

// Runs before anything is drawn: devices that can show the building get it, all others get the text page.
const choose = `try{var d=document.documentElement,p=null;try{p=localStorage.plain}catch(e){}if(!p&&document.createElement('canvas').getContext('webgl2'))d.className='world'}catch(e){}`;

const NAV = PLACES.filter((place) => !/\d$/.test(place.key) && place.key !== "hall");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="plain" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: choose }} />
      </head>
      <body>
        <World />
        <div id="plain">
          <div className="ph">
            {/* A full page load on purpose: it also lets the 3D view start. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/">
              <svg viewBox="-84 -78 373 362" aria-hidden="true">
                <path fillRule="evenodd" d={LOGO} />
              </svg>
              Ruhvion Groups
            </a>
            <ShowBuilding />
          </div>
          <nav className="pnav" aria-label="Main">
            {NAV.map((place) => (
              <a key={place.key} href={place.path}>
                {place.title}
              </a>
            ))}
          </nav>
          <main id="page">{children}</main>
          <footer className="pf">
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
