import { NextResponse } from "next/server";
import { MARKETS, resolveMarket } from "./config/markets";

export function middleware(request) {
  const url = request.nextUrl;
  const hostname = request.headers.get("host")?.split(":")[0] || url.hostname;
  if (hostname === "www.weblery.com") {
    const canonical = new URL(url.pathname + url.search, "https://weblery.com");
    return NextResponse.redirect(canonical, 308);
  }

  const market = resolveMarket(hostname, url.searchParams.get("market"));
  if (market === "us" && ["/pricing", "/onboarding"].includes(url.pathname)) {
    const destination = new URL("/contact", hostname === "us.weblery.com" ? MARKETS.us.origin : url.origin);
    if (["localhost", "127.0.0.1"].includes(hostname)) destination.searchParams.set("market", "us");
    return NextResponse.redirect(destination);
  }

  // Serve the requested region consistently to visitors and crawlers. No IP lookups.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-weblery-market", market);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)", "/robots.txt", "/sitemap.xml"],
};
