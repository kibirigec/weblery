import { notFound } from "next/navigation";
import { publishedProjects } from "../../../config/projects.mjs";
import { pageMetadata } from "../../../lib/seo";
import PageSchema from "../../components/PageSchema";
import Image from "next/image";
import { Reveal } from "../../components/Motion";
import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import Gallery from "./Gallery";
import Closing from "../../components/Closing";
import PageIntro from "../../components/PageIntro";

export function generateStaticParams() { return publishedProjects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = publishedProjects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(`/our-work/${slug}`, project);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const project = publishedProjects.find(item => item.slug === slug);
  if (!project) notFound();
  const next = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length];
  return <>
    <PageSchema path={`/our-work/${slug}`} project={project} />
    <PageIntro title={project.client} label={<Link href="/our-work">Our work</Link>}>{project.serviceDescription}</PageIntro>
    <article className="shell section">
      <section className="case-story">
        <Reveal className="case-photo">
          <Image src={project.image} alt={project.imageAlt} fill loading="eager" sizes="(max-width:800px) 90vw, 46vw" />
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
          <h2>{project.design}</h2>
          <p>{project.fullDescription}</p>
          <Link className="text-link" href="/services/website-design">How we design websites <ArrowUpRight /></Link>
          {project.link && !project.underMaintenance &&
            <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight /></a>}
        </div>
        <ul className="feature-list" aria-label="Project deliverables">
          {project.deliverables.map(item => <li className="feature-card" key={item}>
            <CircleCheck aria-hidden="true" />{item}
          </li>)}
        </ul>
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
