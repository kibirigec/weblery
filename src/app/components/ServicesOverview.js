import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import WhatsApp from "./WhatsApp";

export async function Conversation() {
  const { message, reply, answer, followUp } = REGIONS[await getMarket()];
  return (
    <figure className="conversation">
      <figcaption><WhatsApp /> WhatsApp example</figcaption>
      <p>{message}<small>10:41 pm</small></p>
      <p>{reply}<small>10:41 pm</small></p>
      <p>{answer}<small>10:42 pm</small></p>
      <p>{followUp}<small>10:42 pm</small></p>
    </figure>
  );
}

export default async function ServicesOverview() {
  const market = await getMarket();
  const [image, client] = {
    ug: ["fort-haven.png", "Fort Haven"],
    us: ["hg-garage/hg-garage-desktop.png", "H&G Garage"],
    ae: ["nirvan/desktop.jpg", "Nirvan Restaurant"],
  }[market];
  return (
    <section className="shell section services">
      <article>
        <div className="service-scene web-scene">
          <div className="web-screen">
            <Image src={`/portfolio/${image}`} alt={`${client} homepage designed by Weblery`} fill sizes="(max-width: 800px) 75vw, 40vw" />
          </div>
        </div>
        <div className="service-copy">
          <h2>Website design</h2>
          <p>When people search for what you do, can they find you? We build fast, mobile-friendly sites with SEO, AEO and GEO included, so both search engines and AI assistants can understand your business.</p>
          <Link className="text-link" href="/services/website-design">Explore website design <ArrowUpRight /></Link>
        </div>
      </article>
      <article>
        <div className="service-scene"><Conversation /></div>
        <div className="service-copy">
          <h2>WhatsApp automation</h2>
          <p>A customer texts at 10:41 pm. Your AI assistant replies, checks what they need and books a time. It can follow up later or bring in your team with the whole conversation attached.</p>
          <Link className="text-link" href="/services/whatsapp-automation">Explore WhatsApp automation <ArrowUpRight /></Link>
        </div>
      </article>
    </section>
  );
}
