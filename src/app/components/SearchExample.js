"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Search, MessageCircleQuestion, BookOpen, Globe } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, Swap, useQuiet } from "./Motion";

const modes = [
  ["SEO", "Search results", "Search engine optimization helps people find the right page for a specific service or location.", Search],
  ["AEO", "Direct answers", "Answer engine optimization puts a clear answer next to the question a customer might ask.", MessageCircleQuestion],
  ["GEO", "AI recommendations", "Generative engine optimization gives AI tools specific facts they can use to explain when your business fits a customer’s needs.", BookOpen],
];

const examples = {
  ug: [
    ["Weekend stays in Kampala", "Rooms for two in Kampala", "See photos, compare double and twin rooms and request dates for a weekend stay."],
    ["Can I book a room for two?", "Yes. Choose a double or a twin room.", "Send your arrival date and number of nights on WhatsApp to check availability."],
    ["Where could two friends stay this weekend?", "Look for a twin room in Kampala.", "This property lists separate beds, room photos and a direct way to check weekend availability."],
  ],
  us: [
    ["Oil change near me", "Oil changes by appointment", "Check available times for your car and request an appointment with the workshop."],
    ["How do I book an oil change?", "Send your car’s year and model.", "The workshop can then offer a time and confirm the appointment by message."],
    ["Which shop can I book without a call?", "Choose a shop with online scheduling.", "This garage lets you send vehicle details and pick a service time directly from your phone."],
  ],
  ae: [
    ["Terrace restaurant Dubai", "Dinner on the terrace in Dubai", "Browse the dinner menu and request an outdoor table for your group."],
    ["Can I reserve a table outside?", "Yes. Choose terrace seating when you book.", "Include the date, time and number of guests when you request your table."],
    ["Where can four of us eat outdoors in Dubai?", "Consider a restaurant with a bookable terrace.", "This menu includes photos of the dishes, and the booking process lets you request an outdoor table for four."],
  ],
};

export default function SearchExample({ market, photo }) {
  const [active, setActive] = useState(0);
  const quiet = useQuiet();
  const preview = useRef(null);
  function selectExample(index) {
    setActive(index);
    if (preview.current.getBoundingClientRect().top < 0) {
      preview.current.scrollIntoView({ block: "center", behavior: quiet ? "instant" : "smooth" });
    }
  }

  return <Reveal as="section" className="shell section split search-story">
    <div>
      <h2>One business, three ways to find it.</h2>
      <div className="search-modes" role="group" aria-label="Search examples">
        {modes.map(([name], i) => <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>
          {active === i && <motion.span layoutId="active-search" transition={{ duration: quiet ? 0 : 0.3 }} />}
          {name}
        </button>)}
      </div>
      <div ref={preview} className="search-visual">
        <div className="search-window" aria-live="polite" aria-atomic="true" data-nosnippet="">
          <div className="search-caption"><Globe size={18} /><span>{modes[active][0]} ·</span> Illustrative example</div>
          {examples[market].map(([query, heading, body], i) => {
            const [name, , , Icon] = modes[i];
            return <Swap key={name + (active === i)} className={i === active ? "search-result" : "search-inactive"}>
              <div className="example-query"><Icon size={19} />{query}</div>
              <div className="search-photo">
                {i === active && <Image src={photo} fill sizes="(max-width: 800px) 80vw, 34vw" alt="" />}
              </div>
              <h3>{heading}</h3>
              <p>{body}</p>
            </Swap>;
          })}
        </div>
      </div>
    </div>
    <div className="feature-list">
      {modes.map(([name, title, description, Icon], i) => (
        <article className="feature-card" key={name}>
          <Icon aria-hidden="true" />
          <div>
            <h3>
              <button type="button" aria-pressed={active === i} onClick={() => selectExample(i)}>
                {title} <span>{name}</span>
              </button>
            </h3>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </div>
  </Reveal>;
}
