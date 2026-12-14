import ProjectRibbon from "./ProjectRibbon";
import PortfolioGrid from "./PortfolioGrid";
import Spotlight from "./Spotlight";
import { publishedProjects as projects, portfolioOrder, previewPath } from "@/config/projects.mjs";
import { REGIONS } from "@/config/regions";
import { getMarket } from "@/lib/seo";

function projectCard({ slug, client, image, imageAlt, group, serviceDescription }) {
  return { slug, client, image, imageAlt, group, serviceDescription };
}

export async function WorkRibbon() {
  const { featured } = REGIONS[await getMarket()];
  const slides = featured.map(slug => ({
    slug,
    client: projects.find(project => project.slug === slug).client,
    preview: previewPath(slug, "desktop"),
  }));
  return <ProjectRibbon slides={slides} />;
}

export async function SelectedWork() {
  const market = await getMarket();
  const selections = {
    ug: ["flex-impressions", "fort-haven", "hg-garage"],
    us: ["hg-garage", "flex-impressions", "fort-haven"],
    ae: ["nirvan-restaurant", "fort-haven", "flex-impressions"],
  };
  return <Spotlight slides={selections[market].map(slug => projectCard(projects.find(p => p.slug === slug)))} />;
}

export async function WorkGrid() {
  const { featured } = REGIONS[await getMarket()];
  return <PortfolioGrid cards={portfolioOrder(featured).map(projectCard)} />;
}
