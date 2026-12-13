import Link from "next/link";
import JsonLd from "./JsonLd";

export default function FaqSection({ items, title = "Frequently asked questions", dark = false, id }) {
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
  return (
    <section id={id} className={`py-24 md:py-32 global-padding ${dark ? "bg-[#020f24] text-white" : "bg-white text-[#020f24]"}`}>
      <JsonLd data={schema} />
      <div className="mx-auto max-w-4xl">
        <h2 className={`text-display-m md:text-display-s font-semibold mb-12 ${dark ? "text-white!" : ""}`}>{title}</h2>
        {items.map(({ question, answer }) => (
          <details key={question} className={`group border-b py-7 ${dark ? "border-white/20" : "border-black/15"}`}>
            <summary className="flex items-start justify-between gap-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className={`text-subtitle-m md:text-subtitle font-normal ${dark ? "text-white!" : ""}`}>{question}</h3>
              <span aria-hidden="true" className="text-2xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className={`pt-6 text-body-m md:text-body leading-relaxed max-w-3xl ${dark ? "text-white/75" : "text-neutral-600"}`}>{answer}</p>
          </details>
        ))}
        <p className="mt-8 text-body-m"><Link href="/contact" className="underline underline-offset-4">Discuss your project with Weblery</Link></p>
      </div>
    </section>
  );
}
