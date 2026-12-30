import { NextResponse, type NextRequest } from "next/server";
import { SITE_CONFIG } from "./lib/ruhvion-data";

const rateWindowMs = 60_000;
const maxRequestsPerWindow = 15;
const ipHits = new Map<string, { count: number; resetAt: number }>();

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];

  // Canonical host redirect: www.ruhviongroups.com -> ruhviongroups.com
  if (host === "www.ruhviongroups.com") {
    const target = new URL(request.url);
    target.protocol = "https:";
    target.host = "ruhviongroups.com";
    return NextResponse.redirect(target, 308);
  }

  const response = NextResponse.next();

  // Prevent preview/workers.dev subdomains from being indexed as duplicate sites
  if (host.endsWith(".workers.dev") || host.endsWith(".pages.dev")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  // Security headers across all routes
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // Sliding-window rate limiting on enquiry submissions
  if (
    request.nextUrl.pathname.startsWith("/api/enquiry") &&
    request.method === "POST"
  ) {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";
    const now = Date.now();
    const record = ipHits.get(ip);

    if (!record || now > record.resetAt) {
      ipHits.set(ip, { count: 1, resetAt: now + rateWindowMs });
    } else if (record.count >= maxRequestsPerWindow) {
      return NextResponse.json(
        {
          type: `${SITE_CONFIG.url}/errors/rate-limited`,
          title: "Too Many Requests",
          status: 429,
          detail: "Please wait a minute before sending another enquiry.",
        },
        { status: 429 }
      );
    } else {
      record.count += 1;
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|world/|fonts/|images/).*)"],
};
