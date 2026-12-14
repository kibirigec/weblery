import { Plus } from "lucide-react";
import JsonLd from "./JsonLd";

export default function FaqSection({ items }) {
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
  return (
    <section id="faq" className="section shell split faq">
      <JsonLd data={schema} />
      <h2>Questions <br />we get asked.</h2>
      <div>
        {items.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<Plus aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
