import Image from "next/image";
import { Reveal } from "./Motion";

const stages = [
  {
    title: "Map the questions",
    description: "We start with real messages from customers. The questions they ask most often shape the pages we plan and the replies we write.",
    image: "/images/old-images/pexels-picjumbo-com-55570-196645.jpg",
    alt: "A page layout sketched on paper",
  },
  {
    title: "Build a preview",
    description: "You get a working version to try on your phone. Search for a service, send a test message or go through a booking as a customer would.",
    image: "/images/services/web-design.png",
    alt: "A set of layered website previews",
  },
  {
    title: "Test it together",
    description: "We check links, forms and replies together, including the moment a person needs to take over. Then we launch and show your team how to run it.",
    image: "/images/about/hero.jpeg",
    alt: "People reviewing work together around a table",
  },
];

export default function ProcessNotes() {
  return <section className="shell section process-notes">
    <Reveal as="h2">From first sketch to launch.</Reveal>
    <div className="process-grid">
      {stages.map(({ title, description, image, alt }, i) => (
        <Reveal as="article" key={title} delay={i * 0.07}>
          <div className="process-image">
            <Image src={image} alt={alt} fill sizes="(max-width: 800px) 90vw, 29vw" />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </Reveal>
      ))}
    </div>
  </section>;
}
