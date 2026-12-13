import { MARKETS } from "../config/markets";
import { getMarket } from "../lib/seo";

export default async function robots() {
  const market = MARKETS[await getMarket()];
  return {
    // Search and answer crawlers inherit these rules; don't block JS, CSS or images.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${market.origin}/sitemap.xml`,
  };
}
