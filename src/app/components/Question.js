"use client";

import { Plus } from "lucide-react";
import { useEffect } from "react";
import { useAnimate } from "motion/react";
import { ease, useQuiet } from "./Motion";

export default function Question({ id, question, answer }) {
  const [scope, animate] = useAnimate();
  const quiet = useQuiet();
  useEffect(() => {
    function showAnswer() {
      if (location.hash === "#" + id) scope.current.open = true;
    }
    showAnswer();
    window.addEventListener("hashchange", showAnswer);
    return () => window.removeEventListener("hashchange", showAnswer);
  }, [id, scope]);
  return <details id={id} ref={scope} onToggle={event => {
    if (event.currentTarget.open && !quiet) {
      animate("p", { opacity: [0.2, 1], y: [-9, 0] }, { duration: 0.32, ease });
    }
  }}>
    <summary>{question}<Plus aria-hidden="true" /></summary>
    <p>{answer}</p>
  </details>;
}
