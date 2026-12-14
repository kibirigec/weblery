import { MARKETS, marketAlternates } from "../config/markets";
import { publishedProjects } from "../config/projects.mjs";
import { SEO_PAGES } from "../config/seo-pages";
import { getMarket } from "../lib/seo";

export default async function sitemap() {
  const { origin, language } = MARKETS[await getMarket()];
  function entry(path) {
    const languages = marketAlternates(path);
    return { url: languages[language], alternates: { languages } };
  }
  return [
    ...Object.keys(SEO_PAGES).filter(path => !SEO_PAGES[path].noindex).map(entry),
    ...publishedProjects.map(project => ({
      ...entry(`/our-work/${project.slug}`),
      images: [project.image, ...project.gallery.map(item => item.poster || item.src)]
        .map(src => new URL(src, origin).href),
    })),
  ];
}
