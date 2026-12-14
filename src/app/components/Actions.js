import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getMarket } from "@/lib/seo";
import { chatUrl } from "@/lib/whatsapp";
import WhatsApp from "./WhatsApp";

export default async function Actions({ interest }) {
  const message = interest === "website" ? "Hi Weblery! I’d like to discuss a website."
    : interest === "whatsapp" ? "Hi Weblery! I’d like to automate my WhatsApp replies." : undefined;
  return <div className="actions">
    <a href={chatUrl(await getMarket(), message)} className="button ink" target="_blank" rel="noopener noreferrer">
      <WhatsApp /> Chat on WhatsApp
    </a>
    <Link className="button light" href={interest ? `/contact?interest=${interest}` : "/contact"}>
      Start a project <ArrowUpRight />
    </Link>
  </div>;
}
