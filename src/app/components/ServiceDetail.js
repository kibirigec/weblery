import Link from "next/link";
import {
  ArrowUpRight, BellRing, CalendarCheck, ContactRound, ListFilter,
  MessageCircleQuestion, MessageCircleReply, Search, Sparkles,
} from "lucide-react";
import { SERVICE_FAQS } from "@/config/faqs";
import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { WebsiteExample, example } from "./ServicesOverview";
import { AfterHours, Handoff } from "./AfterHours";
import { Reveal } from "./Motion";
import SearchExample from "./SearchExample";
import { WorkRibbon } from "./Work";
import Actions from "./Actions";
import PageIntro from "./PageIntro";
import PageSchema from "./PageSchema";
import FaqSection from "./FaqSection";
import FeatureList from "./FeatureList";
import Closing from "./Closing";

const content = {
  website: {
    heading: ["Website design", "that gets you found."],
    subheading: "How we build for search.",
    steps: [
      [Search, "Search engine optimization (SEO)", "We match each page to a customer need, write descriptive titles and connect related pages. We check mobile speed, redirects and the sitemap before launch."],
      [MessageCircleQuestion, "Answer engine optimization (AEO)", "We put the answer close to the question. Clear headings, concise explanations and FAQs help readers and answer engines pick out details like what you offer and how to book."],
      [Sparkles, "Generative engine optimization (GEO)", "We describe your business consistently, support claims with real examples and add structured data that matches the page. This gives AI search tools useful information to draw on."],
    ],
    next: ["Explore WhatsApp automation", "/services/whatsapp-automation"],
  },
  whatsapp: {
    heading: ["WhatsApp", "replies after hours."],
    subheading: "What happens after “Hi”?",
    steps: [
      [MessageCircleReply, "Instant replies", "An AI assistant uses your approved information to answer questions about services, hours and pricing, even at night."],
      [ListFilter, "Lead qualification", "Ask only what matters for the next step, such as a location, a preferred date or the size of a job. Your team gets the details in one place."],
      [CalendarCheck, "Appointment booking", "Connect your calendar so customers can choose a time in the chat. They get a confirmation and your team sees the booking."],
      [BellRing, "Follow-ups", "Set up reminders and agreed check-ins for customers who want to hear back. Stop the sequence when they reply, book or opt out."],
      [ContactRound, "Human handover", "If a customer asks for a person or the assistant can’t answer, the conversation goes to your team with context so nobody has to start again."],
    ],
    next: ["Explore website design", "/services/website-design"],
  },
};

export default async function ServiceDetail({ service }) {
  const info = content[service];
  const market = await getMarket();
  const region = REGIONS[market];
  const website = service === "website";
  const project = example(market);
  const questions = website ? SERVICE_FAQS.website : [...SERVICE_FAQS.whatsapp, {
    id: "after-hours-message",
    question: "What should an after-hours WhatsApp reply say?",
    answer: `Say when a person will respond and ask for the details needed to help. For example, “${region.awayMessage}”`,
  }];
  const path = website ? "/services/website-design" : "/services/whatsapp-automation";
  return <>
    <PageSchema path={path} />
    <PageIntro title={info.heading} label={<Link href="/services">Our services</Link>} actions={<Actions interest={service} />}>
      {region[service]}
    </PageIntro>
    {website ? <WorkRibbon /> : <AfterHours photo={project.image} />}
    <section className="shell section split steps">
      <div>
        <div className="step-introduction">
          <h2>{info.subheading}</h2>
          {website ? <p className="step-intro">{region.example}</p> : <Handoff market={market} />}
        </div>
      </div>
      <div>
        <FeatureList items={info.steps} />
        <Link className="text-link" href={info.next[1]}>{info.next[0]} <ArrowUpRight /></Link>
      </div>
    </section>
    {website && <>
      <SearchExample market={market} photo={project.image} />
      <section className="shell section services">
        <article>
          <WebsiteExample />
          <Reveal className="service-copy">
            <h2>Ready for the small screen.</h2>
            <p>{region.designExample}</p>
            <p>We check those steps on mobile and desktop, test forms and booking links, and walk you through updating your pages.</p>
            <Link className="text-link" href={`/our-work/${project.slug}`}>See the {project.client} website <ArrowUpRight /></Link>
          </Reveal>
        </article>
      </section>
    </>}
    <FaqSection path={path} items={questions} />
    <Closing interest={service} />
  </>;
}
