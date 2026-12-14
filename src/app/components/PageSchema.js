import { getMarket, organizationId } from "@/lib/seo";
import { MARKETS } from "@/config/markets";
import { WEBSITE_SCOPE } from "@/config/faqs";
import { REGIONS } from "@/config/regions";
import { portfolioOrder } from "@/config/projects.mjs";
import { pageInfo, SEO_PAGES } from "@/config/seo-pages";
import JsonLd from "./JsonLd";

function list(items) {
  return items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item }));
}

export default async function PageSchema({ path, project }) {
  const key = await getMarket();
  const { origin, label, language } = MARKETS[key];
  const info = pageInfo(path, key, project);
  const url = path === "/" ? origin : origin + path;
  const organization = { "@id": organizationId };
  const page = {
    "@type": info.type || "WebPage", "@id": url + "#webpage", url,
    name: info.title, description: info.description, inLanguage: language,
    isPartOf: { "@id": origin + "/#website" }, publisher: organization,
  };
  const graph = [page];

  if (path !== "/") {
    const trail = [["Home", origin]];
    if (info.service) trail.push(["Services", origin + "/services"]);
    if (project) trail.push(["Our work", origin + "/our-work"]);
    trail.push([info.name || info.title, url]);
    page.breadcrumb = { "@id": url + "#breadcrumbs" };
    graph.push({ "@type": "BreadcrumbList", ...page.breadcrumb, itemListElement: list(trail) });
  }

  if (info.service) {
    page.mainEntity = { "@id": url + "#service" };
    graph.push({
      "@type": "Service", ...page.mainEntity, url, name: info.name, serviceType: info.name,
      description: info.service === "website" ? WEBSITE_SCOPE : info.description,
      provider: organization, areaServed: { "@type": "Country", name: label },
      mainEntityOfPage: { "@id": page["@id"] },
    });
  } else if (project) {
    page.mainEntity = { "@id": url + "#project" };
    graph.push({
      "@type": "CreativeWork", ...page.mainEntity, url, name: info.title, description: info.description,
      image: new URL(project.image, origin).href, creator: organization, keywords: project.deliverables,
      mainEntityOfPage: { "@id": page["@id"] },
    });
  } else if (info.type === "CollectionPage") {
    const items = path === "/our-work"
      ? portfolioOrder(REGIONS[key].featured).map(({ client, slug }) => [client, origin + "/our-work/" + slug])
      : Object.entries(SEO_PAGES).filter(([, item]) => item.service).map(([route, item]) => [item.name, origin + route]);
    page.mainEntity = { "@type": "ItemList", numberOfItems: items.length, itemListElement: list(items) };
  } else if (["/", "/about", "/contact"].includes(path)) {
    page.about = organization;
  }
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
