import Question from "./Question";
import { Reveal } from "./Motion";
import JsonLd from "./JsonLd";

export default function FaqSection({ items }) {
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
  return (
    <section id="faq" className="section shell split faq">
      <JsonLd data={schema} />
      <Reveal as="h2">Questions <br />we get asked.</Reveal>
      <Reveal delay={0.08}>
        {items.map(item => <Question key={item.question} {...item} />)}
      </Reveal>
    </section>
  );
}
