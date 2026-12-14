import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/config/projects";
import { REGIONS } from "@/config/regions";
import { getMarket } from "@/lib/seo";

const projects = PROJECTS.filter(p => !p.comingSoon);

export async function WorkRibbon() {
  const { featured } = REGIONS[await getMarket()];
  return (
    <section className="ribbon" aria-label="Featured websites">
      <div className="ribbon-inner">
        {featured.map(slug => {
          const project = projects.find(item => item.slug === slug);
          return <Link href={`/our-work/${slug}`} key={slug} className="sample" aria-label={`View ${project.client} website project`}>
            <Image src={project.previewImage ?? project.gallery[0].src} alt={`${project.client} homepage`} fill
              sizes="(max-width: 580px) 62vw, (max-width: 900px) 39vw, (max-width: 1700px) 29vw, 500px" />
          </Link>;
        })}
      </div>
      <Link className="text-link" href="/our-work">Explore our work <ArrowUpRight /></Link>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <Link href={`/our-work/${project.slug}`} className="project">
      <div className="project-image">
        <Image src={project.image} alt={project.client} fill sizes="(max-width: 800px) 92vw, (max-width: 1400px) 44vw, 620px" />
      </div>
      <h2>{project.client} <ArrowUpRight /></h2>
      <p>{project.serviceDescription}</p>
    </Link>
  );
}

export async function WorkGrid() {
  const { featured } = REGIONS[await getMarket()];
  const slugs = [...new Set([...featured.slice(1, 4), ...projects.map(p => p.slug)])];
  return <div className="shell section work-grid">
    {slugs.map(slug => <ProjectCard key={slug} project={projects.find(p => p.slug === slug)} />)}
  </div>;
}
