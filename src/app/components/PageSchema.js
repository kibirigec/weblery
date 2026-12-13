import { getMarket, breadcrumbs } from "@/lib/seo";
import { MARKETS } from "@/config/markets";
import { SEO_PAGES } from "@/config/seo-pages";
import JsonLd from "./JsonLd";

export default async function PageSchema({ path }) {
  const market = MARKETS[await getMarket()];
  const page = SEO_PAGES[path];
  const trail = [["Home", "/"]];
  if (path.startsWith("/services/")) trail.push(["Services", "/services"]);
  trail.push([page.name || page.title, path]);
  const url = `${market.origin}${path}`;
  const entity = {
    "@context": "https://schema.org", "@type": page.name ? "Service" : path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
    "@id": `${url}#${page.name ? "service" : "webpage"}`, url,
    name: page.name || page.title, description: page.description,
    ...(page.name ? { provider: { "@id": "https://weblery.com/#organization" }, areaServed: { "@type": "Country", name: market.label } } : { isPartOf: { "@id": `${market.origin}/#website` }, inLanguage: market.language }),
  };
  return <><JsonLd data={breadcrumbs(market.origin, trail)} /><JsonLd data={entity} /></>;
}
