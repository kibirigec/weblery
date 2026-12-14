import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getMarket } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import PageIntro from "../components/PageIntro";
import { WorkRibbon } from "../components/Work";
import Closing from "../components/Closing";

export default async function About() {
  const region = REGIONS[await getMarket()];
  return <>
    <PageIntro title="We’re Weblery.">We’re a small design and automation studio. We build websites that help people find you and WhatsApp conversations that help them take the next step.</PageIntro>
    <WorkRibbon />
    <section className="shell split section steps">
      <div><h2>Working with us.</h2><p>{region.location}</p></div>
      <div>
        <article><h3>Start with a real question.</h3><p>What do customers ask before they book, buy or visit? We use those conversations to decide what goes on your site and what WhatsApp can handle.</p></article>
        <article><h3>Try it before we launch.</h3><p>Review the pages on your own phone or test the replies with messages your customers actually send. We refine the details together.</p></article>
        <article><h3>Take the controls.</h3><p>We walk your team through the finished setup, from updating content to stepping into a live conversation.</p></article>
        <Link className="text-link" href="/services">See our services <ArrowUpRight /></Link>
      </div>
    </section>
    <Closing />
  </>;
}
