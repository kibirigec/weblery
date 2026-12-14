import PageSchema from "@/app/components/PageSchema";
import Link from "next/link";
import Image from "next/image";
import FeatureList from "../components/FeatureList";
import { ArrowUpRight, MessageCircleQuestion, MessagesSquare, Moon, SlidersHorizontal, Smartphone } from "lucide-react";
import { getMarket, pageMetadata } from "@/lib/seo";
import { REGIONS } from "@/config/regions";
import { Reveal } from "../components/Motion";
import PageIntro from "../components/PageIntro";
import { SelectedWork } from "../components/Work";
import Closing from "../components/Closing";

export function generateMetadata() {
  return pageMetadata("/about");
}

const photos = [
  ["/images/about/black.jpeg", "A designer working at a laptop"],
  ["/images/about/hero.jpeg", "A group reviewing work around a shared desk"],
  ["/images/old-images/ui-image-3.jpg", "Sketches for a new website"],
];

export default async function About() {
  const region = REGIONS[await getMarket()];
  return <>
    <PageSchema path="/about" />
    <PageIntro title="We’re Weblery.">We’re a small design and automation studio. We build websites that help people find you and WhatsApp conversations that help them take the next step.</PageIntro>
    <div className="shell section studio-photos">
      {photos.map(([src, alt], i) => (
        <Reveal key={src} delay={i * 0.11}>
          <Image src={src} fill alt={alt} loading={i === 1 ? "eager" : "lazy"} sizes={i === 1 ? "(max-width: 700px) 90vw, 46vw" : "(max-width: 700px) 44vw, 22vw"} />
        </Reveal>
      ))}
    </div>
    <section className="shell split section steps">
      <Reveal className="step-introduction"><h2>Working with us.</h2><p className="step-intro">{region.location}</p></Reveal>
      <div>
        <FeatureList items={[
          [MessageCircleQuestion, "Start with a real question.", "What do customers ask before they book, buy or visit? We use those conversations to decide what goes on your site and what WhatsApp can handle."],
          [Smartphone, "Try it before we launch.", "Review the pages on your own phone or test the replies with messages your customers actually send. We refine the details together."],
          [SlidersHorizontal, "Take the controls.", "We walk your team through the finished setup, from updating content to stepping into a live conversation."],
        ]} />
        <Link className="text-link" href="/services">See our services <ArrowUpRight /></Link>
      </div>
    </section>
    <SelectedWork />
    <section className="shell section split steps">
      <Reveal as="h2">Why websites and WhatsApp?</Reveal>
      <div>
        <FeatureList items={[
          [Moon, "A question at 10 pm", "A guest sees a room online at ten at night. They want to know if it’s free on Friday. By the time someone replies in the morning, they may have booked somewhere else."],
          [MessagesSquare, "A reply while they’re deciding", "That gap is why we work on both sides of the conversation. The website helps someone choose. WhatsApp lets them ask the last question while they’re still interested."],
        ]} />
        <Link className="text-link" href="/services/whatsapp-automation">Try an after-hours reply <ArrowUpRight /></Link>
      </div>
    </section>
    <Closing />
  </>;
}
