import { cache } from "react";
import { headers } from "next/headers";
import { MARKETS, marketAlternates } from "../config/markets";
import { pageInfo } from "../config/seo-pages";

export const organizationId = "https://weblery.com/#organization";

export const getMarket = cache(async () => {
  const requestHeaders = await headers();
  const market = requestHeaders.get("x-weblery-market");
  return Object.hasOwn(MARKETS, market) ? market : "ug";
});

export async function pageMetadata(path, project) {
  const key = await getMarket();
  const market = MARKETS[key];
  const page = pageInfo(path, key, project);
  const url = marketAlternates(path)[market.language];
  const host = (await headers()).get("host")?.split(":")[0];
  const noindex = page.noindex || host?.endsWith(".workers.dev");
  const title = `${page.title} | Weblery`;
  const description = page.description;
  const image = {
    url: new URL(page.image || "/social-preview.png", market.origin).href,
    alt: page.imageAlt || "Weblery website design and WhatsApp automation",
    ...(!page.image && { width: 1200, height: 630 }),
  };
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, ...(noindex ? {} : { languages: marketAlternates(path) }) },
    openGraph: {
      type: "website", url, siteName: "Weblery", title, description,
      locale: market.locale, images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noindex ? { index: false, follow: true } : {
      index: true, follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}
