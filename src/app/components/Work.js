import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RibbonMotion } from "./Devices";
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
  return (
    <section className="ribbon" aria-label="Featured websites">
      <RibbonMotion>
        {featured.map((slug, i) => {
          const project = projects.find(item => item.slug === slug);
          return <Link href={`/our-work/${slug}`} key={slug} className="sample" aria-label={`View ${project.client} website project`}>
            <Image src={previewPath(slug, "desktop")} alt={`${project.client} homepage`} fill loading={i === 2 ? "eager" : "lazy"}
              sizes="(max-width: 580px) 62vw, (max-width: 900px) 39vw, (max-width: 1700px) 29vw, 500px" />
          </Link>;
        })}
      </RibbonMotion>
      <Link className="text-link" href="/our-work">Explore our work <ArrowUpRight /></Link>
    </section>
  );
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
