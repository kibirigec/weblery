import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse, userAgent } from "next/server";
import { MARKETS, resolveMarket } from "./config/markets";

const gulfCountries = new Set(["AE", "BH", "KW", "OM", "QA", "SA"]);

function visitorCountry(headers) {
  const country = headers.get("cf-ipcountry");
  if (country) return country.toUpperCase();
  try {
    // The Worker also has native country data when the IP header is disabled.
    return getCloudflareContext().cf?.country;
  } catch {
    // Standalone Next.js has no Worker request context.
    return undefined;
  }
}

function entryMarket(request) {
  const { headers, method, nextUrl } = request;
  const destination = headers.get("sec-fetch-dest");
  if (
    (method !== "GET" && method !== "HEAD") ||
    nextUrl.pathname === "/robots.txt" || nextUrl.pathname === "/sitemap.xml" ||
    (destination && destination !== "document") ||
    headers.has("rsc") || headers.has("next-router-prefetch") ||
    headers.get("purpose") === "prefetch"
  ) return "ug";

  const country = visitorCountry(headers);
  if (country !== "US" && !gulfCountries.has(country)) return "ug";

  // Keep every regional URL crawlable, including from US-based search and AI crawlers.
  if (userAgent(request).isBot || /bot\b|crawler|spider|ChatGPT-User|Perplexity-User|Claude-User/i.test(headers.get("user-agent"))) {
    return "ug";
  }
  return country === "US" ? "us" : "ae";
}

export function middleware(request) {
  const url = request.nextUrl;
  const hostname = (request.headers.get("host")?.split(":")[0] || url.hostname).toLowerCase();
  if (hostname === "weblery.com" || hostname === "www.weblery.com") {
    const target = entryMarket(request);
    if (target !== "ug" || hostname === "www.weblery.com") {
      const destination = new URL(MARKETS[target].origin);
      destination.pathname = url.pathname;
      destination.search = url.search;
      if (target === "ug") return NextResponse.redirect(destination, 308);
      return NextResponse.redirect(destination, {
        status: 307,
        headers: { "Cache-Control": "private, no-store" },
      });
    }
  }

  const market = resolveMarket(hostname, url.searchParams.get("market"));

  // The final hostname is the source of truth for page content and metadata.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-weblery-market", market);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)", "/robots.txt", "/sitemap.xml"],
};
