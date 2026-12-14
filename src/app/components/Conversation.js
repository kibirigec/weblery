"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { CheckCheck, RotateCcw } from "lucide-react";
import { ease, useQuiet } from "./Motion";
import WhatsApp from "./WhatsApp";

const options = {
  ug: ["Double room", "A double for two, please.", "I’ve added your room choice and dates to the request. What name should I put it under?"],
  us: ["9 AM", "9 AM works for me.", "Great. What name should I use for the 9 AM oil change?"],
  ae: ["Terrace", "A table on the terrace, please.", "A terrace table for four at 8 pm. What name should we use for the reservation?"],
};

export default function Conversation({ market, messages, photo }) {
  const quiet = useQuiet();
  const primary = useRef(null);
  const [choice, setChoice] = useState(null);
  const [label, answer, response] = options[market];
  const replies = choice === "person"
    ? ["Could I speak to someone?", "Of course. I’ll pass the details to our team so they can pick up here when we open."]
    : [answer, response];
  const lines = choice ? [...messages.slice(-2), ...replies] : messages;
  return <figure className="conversation">
    <figcaption>
      <Image src={photo} width={40} height={40} alt="" />
      <span>WhatsApp example<small>After hours</small></span>
      <WhatsApp size={25} />
    </figcaption>
    <div className="bubbles" aria-live="polite" aria-atomic="true" data-nosnippet="">
      {lines.map((message, i) => <motion.p key={message}
        initial={false} viewport={{ once: true }}
        whileInView={quiet ? undefined : { y: [12, 0], scale: [0.94, 1], opacity: [0.1, 1] }}
        transition={{ ease, duration: 0.4, delay: choice ? Math.max(0, i-2) * 0.35 : i * 0.19 }}>
        {message}<small>10:{(choice ? 42 : 41) + Math.floor(i/2)} pm {i % 2 === 1 && <CheckCheck size={15} />}</small>
      </motion.p>)}
    </div>
    <div className="reply-demo">
      <span>{choice ? "Example response" : "Try a reply"}</span>
      <button ref={primary} onClick={() => setChoice(choice ? null : "book")}>
        {choice ? <><RotateCcw size={14} /> Replay</> : label}
      </button>
      {!choice && <button onClick={() => {
        setChoice("person");
        primary.current.focus({ preventScroll: true });
      }}>Ask a person</button>}
    </div>
  </figure>;
}
