import { cache } from "react";
import { headers } from "next/headers";
import { MARKETS, marketAlternates } from "../config/markets";

export const getMarket = cache(async () => {
  const requestHeaders = await headers();
  const market = requestHeaders.get("x-weblery-market");
  return Object.hasOwn(MARKETS, market) ? market : "ug";
});

export async function pageMetadata({ title, description, path, image = "/social-preview.png", noindex = false }) {
  const market = MARKETS[await getMarket()];
  const url = `${market.origin}${path === "/" ? "" : path}`;
  const homeTitles = {
    "en-UG": "Website Design & WhatsApp Automation in Uganda",
    "en-US": "Website Design & WhatsApp Automation for US Businesses",
    "en-AE": "Website Design & WhatsApp Automation in the UAE",
  };
  const fullTitle = `${path === "/" ? homeTitles[market.language] : title} | Weblery`;
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: url, ...(noindex ? {} : { languages: marketAlternates(path) }) },
    openGraph: {
      type: "website", url, siteName: "Weblery", title: fullTitle, description,
      locale: market.locale,
      images: [{ url: new URL(image, market.origin).href, alt: `${title} — Weblery`, ...(image === "/social-preview.png" ? { width: 1200, height: 630 } : {}) }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [new URL(image, market.origin).href] },
    robots: noindex ? { index: false, follow: true } : {
      index: true, follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

export function breadcrumbs(origin, items) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], index) => ({
    "@type": "ListItem", position: index + 1, name, item: `${origin}${path === "/" ? "" : path}`,
  })) };
}
