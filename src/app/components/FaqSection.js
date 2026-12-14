import Question from "./Question";
import { Reveal } from "./Motion";
import JsonLd from "./JsonLd";
import { getMarket } from "@/lib/seo";
import { MARKETS } from "@/config/markets";

export default async function FaqSection({ items, groups, path }) {
  const { origin, language } = MARKETS[await getMarket()];
  const url = path === "/" ? origin : origin + path;
  const sections = groups ?? [{ title: <>Questions <br />we get asked.</>, items }];
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    "@id": url + "#faq", isPartOf: { "@id": url + "#webpage" }, inLanguage: language,
    mainEntity: sections.flatMap(section => section.items).map(({ id, question, answer }) => ({
      "@type": "Question", "@id": url + "#" + id, name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <div id="faq" className="section shell faq">
      <JsonLd data={schema} />
      {sections.map(section => (
        <section className="split faq-group" key={section.items[0].id}>
          <Reveal as="h2">{section.title}</Reveal>
          <Reveal delay={0.08}>
            {section.items.map(item => <Question key={item.id} {...item} />)}
          </Reveal>
        </section>
      ))}
    </div>
  );
}
