import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_FAQS } from "@/config/faqs";
import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { Conversation } from "./ServicesOverview";
import { WorkRibbon } from "./Work";
import Actions from "./Actions";
import FaqSection from "./FaqSection";
import Closing from "./Closing";

const content = {
  website: {
    title: "Website design",
    heading: "A website people can find.",
    intro: "We design and build websites around the questions your customers ask. Every project includes SEO, AEO and GEO.",
    subheading: "How we build for search.",
    steps: [
      ["Search engine optimization (SEO)", "We match each page to a customer need, write descriptive titles and connect related pages. We check mobile speed, redirects and the sitemap before launch."],
      ["Answer engine optimization (AEO)", "We put the answer close to the question. Clear headings, concise explanations and FAQs help readers and answer engines pick out details like what you offer and how to book."],
      ["Generative engine optimization (GEO)", "We describe your business consistently, support claims with real examples and add structured data that matches the page. This gives AI search tools useful information to draw on."],
    ],
    next: ["Explore WhatsApp automation", "/services/whatsapp-automation"],
  },
  whatsapp: {
    title: "WhatsApp automation",
    heading: "Still replying after hours.",
    intro: "Give every new lead a useful first reply, even when the last person on your team has gone home.",
    subheading: "What happens after “Hi”?",
    steps: [
      ["Instant replies", "An AI assistant uses your approved information to answer questions about services, hours and pricing, even at night."],
      ["Lead qualification", "Ask only what matters for the next step, such as a location, a preferred date or the size of a job. Your team gets the details in one place."],
      ["Appointment booking", "Connect your calendar so customers can choose a time in the chat. They get a confirmation and your team sees the booking."],
      ["Follow-ups", "Set up reminders and agreed check-ins for customers who want to hear back. Stop the sequence when they reply, book or opt out."],
      ["Human handover", "If a customer asks for a person or the assistant can’t answer, the conversation goes to your team with context so nobody has to start again."],
    ],
    next: ["Explore website design", "/services/website-design"],
  },
};

export default async function ServiceDetail({ service }) {
  const info = content[service];
  const region = REGIONS[await getMarket()];
  return <>
    <header className="page-intro shell">
      <div className="page-label">{info.title}</div>
      <h1>{info.heading}</h1>
      <p>{info.intro}</p>
      <Actions interest={service} />
    </header>
    {service === "website" && <WorkRibbon />}
    <section className="shell section split steps">
      <div>
        <h2>{info.subheading}</h2>
        {service === "website" ? <p>{region.example}</p> : <Conversation />}
      </div>
      <div>
        {info.steps.map(([title, description]) => <article key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>)}
        <Link className="text-link" href={info.next[1]}>{info.next[0]} <ArrowUpRight /></Link>
      </div>
    </section>
    <FaqSection items={SERVICE_FAQS[service]} />
    <Closing interest={service} />
  </>;
}
