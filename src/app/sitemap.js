import { MARKETS, marketAlternates } from "../config/markets";
import { PROJECTS } from "../config/projects";
import { SEO_PAGES } from "../config/seo-pages";
import { getMarket } from "../lib/seo";

export default async function sitemap() {
  const marketKey = await getMarket();
  const market = MARKETS[marketKey];
  const paths = [
    ...Object.entries(SEO_PAGES).filter(([path, page]) => !page.noindex && !(marketKey === "us" && path === "/pricing")).map(([path]) => path),
    ...PROJECTS.filter(project => !project.comingSoon).map(project => `/our-work/${project.slug}`),
  ];
  return paths.map(path => ({
    url: `${market.origin}${path === "/" ? "" : path}`,
    alternates: { languages: marketAlternates(path) },
  }));
}
