import Link from "next/link";
import { getMarket } from "@/lib/seo";
import { MARKETS } from "@/config/markets";
import { chatUrl } from "@/lib/whatsapp";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Motion";
import Brand from "./Brand";

export default async function Footer() {
  const market = await getMarket();
  const { telephone, phoneLabel } = MARKETS[market];
  return (
    <Reveal as="footer" className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <Brand />
          <div>
            <Link href="/services/website-design">Website design</Link>
            <Link href="/services/whatsapp-automation">WhatsApp automation</Link>
            <Link href="/our-work">Our work</Link>
          </div>
          <div>
            <Link href="/about">About us</Link>
            <Link href="/#faq">FAQs</Link>
            <Link href="/contact">Start a project</Link>
          </div>
          <div>
            <a href="mailto:hello@weblery.com">hello@weblery.com</a>
            <a href={`tel:${telephone}`}>{phoneLabel}</a>
            <a href={chatUrl(market)} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Weblery</span>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
        </div>
      </div>
    </Reveal>
  );
}
