import Question from "./Question";
import { Reveal } from "./Motion";
import JsonLd from "./JsonLd";
import { getMarket } from "@/lib/seo";
import { MARKETS } from "@/config/markets";

export default async function FaqSection({ items, path }) {
  const { origin, language } = MARKETS[await getMarket()];
  const url = path === "/" ? origin : origin + path;
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    "@id": url + "#faq", isPartOf: { "@id": url + "#webpage" }, inLanguage: language,
    mainEntity: items.map(({ id, question, answer }) => ({
      "@type": "Question", "@id": url + "#" + id, name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <section id="faq" className="section shell split faq">
      <JsonLd data={schema} />
      <Reveal as="h2">Questions <br />we get asked.</Reveal>
      <Reveal delay={0.08}>
        {items.map(item => <Question key={item.id} {...item} />)}
      </Reveal>
    </section>
  );
}
