import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RibbonMotion } from "./Devices";
import PortfolioGrid from "./PortfolioGrid";
import Spotlight from "./Spotlight";
import { PROJECTS } from "@/config/projects";
import { REGIONS } from "@/config/regions";
import { getMarket } from "@/lib/seo";

const projects = PROJECTS.filter(p => !p.comingSoon);

function projectCard(slug) {
  const { client, image, group, serviceDescription } = projects.find(project => project.slug === slug);
  return { slug, client, image, group, serviceDescription };
}

export async function WorkRibbon() {
  const { featured } = REGIONS[await getMarket()];
  return (
    <section className="ribbon" aria-label="Featured websites">
      <RibbonMotion>
        {featured.map(slug => {
          const project = projects.find(item => item.slug === slug);
          return <Link href={`/our-work/${slug}`} key={slug} className="sample" aria-label={`View ${project.client} website project`}>
            <Image src={project.previewImage ?? project.gallery[0].src} alt={`${project.client} homepage`} fill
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
  return <Spotlight slides={selections[market].map(projectCard)} />;
}

export async function WorkGrid() {
  const { featured } = REGIONS[await getMarket()];
  const slugs = [...new Set([...featured.slice(1, 4), ...projects.map(p => p.slug)])];
  return <PortfolioGrid cards={slugs.map(projectCard)} />;
}
