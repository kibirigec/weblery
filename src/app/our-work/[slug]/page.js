import { notFound } from "next/navigation";
import { PROJECTS } from "../../../config/projects";
import { getMarket, pageMetadata, breadcrumbs } from "../../../lib/seo";
import { MARKETS } from "../../../config/markets";
import JsonLd from "../../components/JsonLd";
import ClientPage from "./ClientPage";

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
  const url = `${market.origin}/our-work/${slug}`;
  return <>
    <JsonLd data={breadcrumbs(market.origin, [["Home", "/"], ["Our work", "/our-work"], [project.client, `/our-work/${slug}`]])} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CreativeWork", "@id": `${url}#project`, url, name: `${project.client} — ${project.type}`, description: project.fullDescription, image: new URL(project.image, market.origin).href, creator: { "@id": "https://weblery.com/#organization" }, keywords: project.deliverables.join(", ") }} />
    <ClientPage slug={slug} />
  </>;
}
