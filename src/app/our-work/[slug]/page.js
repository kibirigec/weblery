import { notFound } from "next/navigation";
import { PROJECTS } from "../../../config/projects";
import { getMarket, pageMetadata, breadcrumbs } from "../../../lib/seo";
import { MARKETS } from "../../../config/markets";
import JsonLd from "../../components/JsonLd";
import Image from "next/image";
import { Reveal } from "../../components/Motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Gallery from "./Gallery";
import Closing from "../../components/Closing";
import PageIntro from "../../components/PageIntro";

const publishedProjects = PROJECTS.filter(project => !project.comingSoon);
export function generateStaticParams() { return publishedProjects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = publishedProjects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata({ title: `${project.client} — ${project.type}`, description: project.serviceDescription, path: `/our-work/${slug}`, image: project.image });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const project = publishedProjects.find(item => item.slug === slug);
  if (!project) notFound();
  const market = MARKETS[await getMarket()];
  const next = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length];
  const url = `${market.origin}/our-work/${slug}`;
  return <>
    <JsonLd data={breadcrumbs(market.origin, [["Home", "/"], ["Our work", "/our-work"], [project.client, `/our-work/${slug}`]])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", "@id": `${url}#project`, url, name: `${project.client} — ${project.type}`, description: project.fullDescription, image: new URL(project.image, market.origin).href, creator: { "@id": "https://weblery.com/#organization" }, keywords: project.deliverables.join(", ") }} />
    <PageIntro title={project.client} label={<Link href="/our-work">Our work</Link>}>{project.serviceDescription}</PageIntro>
    <article className="shell section">
      <section className="case-story">
        <Reveal className="case-photo">
          <Image src={project.image} alt={project.client} fill loading="eager" sizes="(max-width:800px) 90vw, 46vw" />
        </Reveal>
        <Reveal delay={0.08}>
          <span>The question we designed for</span>
          <h2>“{project.question}”</h2>
          <p>{project.story}</p>
        </Reveal>
      </section>
      <Gallery gallery={project.gallery} client={project.client} />
      <Reveal as="section" className="case-info split">
        <div>
          <h2>{project.type}</h2>
          <ul>{project.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <p>{project.fullDescription}</p>
          {project.link && !project.underMaintenance &&
            <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight /></a>}
        </div>
      </Reveal>
      <Reveal>
        <Link className="next-project" href={`/our-work/${next.slug}`}>
          <Image src={next.image} width={180} height={124} alt="" />
          <div><span>Next project</span><h2>{next.client}</h2></div>
          <ArrowUpRight />
        </Link>
      </Reveal>
    </article>
    <Closing interest="website" />
  </>;
}
