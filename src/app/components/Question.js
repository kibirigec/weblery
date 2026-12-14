"use client";

import { Plus } from "lucide-react";
import { useAnimate } from "motion/react";
import { ease, useQuiet } from "./Motion";

export default function Question({ question, answer }) {
  const [scope, animate] = useAnimate();
  const quiet = useQuiet();
  return <details ref={scope} onToggle={event => {
    if (event.currentTarget.open && !quiet) {
      animate("p", { opacity: [0.2, 1], y: [-9, 0] }, { duration: 0.32, ease });
    }
  }}>
    <summary>{question}<Plus aria-hidden="true" /></summary>
    <p>{answer}</p>
  </details>;
}
