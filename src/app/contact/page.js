import PageSchema from "@/app/components/PageSchema";
import FeatureList from "../components/FeatureList";
import { ArrowUpRight, ClipboardCheck, FileText, MessagesSquare } from "lucide-react";
import { getMarket, pageMetadata } from "@/lib/seo";
import { chatUrl } from "@/lib/whatsapp";
import { SERVICES } from "@/config/enquiry";
import WhatsApp from "../components/WhatsApp";
import { Reveal } from "../components/Motion";
import { HeroCopy, HeroTitle } from "../components/PageIntro";
import Flight from "../components/Flight";
import Brief from "./Brief";

export function generateMetadata() {
  return pageMetadata("/contact");
}

const nextSteps = [
  [MessagesSquare, "A quick conversation", "We’ll ask what customers need from you and where they tend to get stuck. A link or an example message is enough to get started."],
  [FileText, "A clear proposal", "You’ll see the pages, conversations and integrations we recommend, along with a price and a delivery plan."],
  [ClipboardCheck, "Your go-ahead", "Review the proposal, ask questions or adjust the scope. Work starts once we agree on what to build."],
];

export default async function Contact({ searchParams }) {
  const market = await getMarket();
  const { interest } = await searchParams;
  const service = typeof interest === "string" && Object.hasOwn(SERVICES, interest) ? interest : "";
  const direct = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

  return <>
    <PageSchema path="/contact" />
    <section className="shell section brief-page">
      <header className="brief-intro">
        <HeroTitle lines={["Let’s talk."]} />
        <HeroCopy compact>Share a quick brief in three steps, or start a conversation now.</HeroCopy>
        <a href={chatUrl(market)} className="button ink" target="_blank" rel="noopener noreferrer">
          <WhatsApp /> Chat on WhatsApp
        </a>
        <a className="text-link" href="mailto:hello@weblery.com">hello@weblery.com <ArrowUpRight /></a>
        <Flight />
      </header>
      <Brief key={service} initialService={service} direct={direct} />
      <noscript><style>{".brief {display:none}"}</style></noscript>
    </section>
    <section className="shell section split steps enquiry-notes">
      <Reveal as="h2">What happens next?</Reveal>
      <FeatureList items={nextSteps} />
    </section>
  </>;
}
