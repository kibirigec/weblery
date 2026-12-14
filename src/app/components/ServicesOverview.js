import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { previewPath, publishedProjects } from "@/config/projects.mjs";
import { Reveal } from "./Motion";
import { Devices } from "./Devices";
import Conversation from "./Conversation";

export function example(market) {
  const slug = { ug: "fort-haven", us: "hg-garage", ae: "nirvan-restaurant" }[market];
  return publishedProjects.find(project => project.slug === slug);
}

export async function WebsiteExample() {
  const project = example(await getMarket());
  return <div className="service-scene web-scene">
    <Devices client={project.client} desktop={previewPath(project.slug, "desktop")} mobile={previewPath(project.slug, "mobile")} />
  </div>;
}

export async function ChatExample() {
  const market = await getMarket();
  const { message, reply, answer, followUp } = REGIONS[market];
  return <div className="service-scene chat-scene">
    <Conversation market={market} messages={[message, reply, answer, followUp]} photo={example(market).image} />
  </div>;
}

export default function ServicesOverview() {
  return (
    <section className="shell section services">
      <article>
        <WebsiteExample />
        <Reveal className="service-copy">
          <h2>Website design</h2>
          <p>When people search for what you do, can they find you? We build fast, mobile-friendly sites with SEO, AEO and GEO included, so search engines and AI assistants can understand your business.</p>
          <Link className="text-link" href="/services/website-design">Explore website design <ArrowUpRight /></Link>
        </Reveal>
      </article>
      <article>
        <ChatExample />
        <Reveal className="service-copy">
          <h2>WhatsApp automation</h2>
          <p>A customer texts at 10:41 pm. Your AI assistant replies, checks what they need and helps them book. It can follow up later or bring in your team with the conversation attached.</p>
          <Link className="text-link" href="/services/whatsapp-automation">Explore WhatsApp automation <ArrowUpRight /></Link>
        </Reveal>
      </article>
    </section>
  );
}
