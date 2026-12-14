import { ArrowUpRight } from "lucide-react";
import { getMarket } from "@/lib/seo";
import { chatUrl } from "@/lib/whatsapp";
import { SERVICES } from "@/config/enquiry";
import WhatsApp from "../components/WhatsApp";
import Brief from "./Brief";

export default async function Contact({ searchParams }) {
  const market = await getMarket();
  const { interest } = await searchParams;
  const service = typeof interest === "string" && Object.hasOwn(SERVICES, interest) ? interest : "";
  const direct = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

  return <section className="shell section brief-page">
    <div className="brief-intro">
      <h1>Let’s talk.</h1>
      <p>Share a quick brief in three steps, or start a conversation now.</p>
      <a href={chatUrl(market)} className="button ink" target="_blank" rel="noopener noreferrer">
        <WhatsApp /> Chat on WhatsApp
      </a>
      <a className="text-link" href="mailto:hello@weblery.com">hello@weblery.com <ArrowUpRight /></a>
    </div>
    <Brief key={service} initialService={service} direct={direct} />
    <noscript><style>{".brief {display:none}"}</style></noscript>
  </section>;
}
