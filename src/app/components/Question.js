"use client";

import { Plus } from "lucide-react";
import { useEffect, useRef } from "react";
import { useQuiet } from "./Motion";

export default function Question({ id, question, answer }) {
  const details = useRef(null);
  const movement = useRef(null);
  const quiet = useQuiet();

  useEffect(() => {
    function showAnswer() {
      if (location.hash === "#" + id) details.current.open = true;
    }
    showAnswer();
    window.addEventListener("hashchange", showAnswer);
    return () => window.removeEventListener("hashchange", showAnswer);
  }, [id]);

  function toggle(event) {
    const panel = details.current;
    if (quiet || !panel.animate) return;
    event.preventDefault();

    // Keep native details open until the closing animation finishes. A second
    // click reverses from the current height instead of jumping to an endpoint.
    const opening = !panel.open || panel.hasAttribute("data-closing");
    const start = panel.getBoundingClientRect().height;
    movement.current?.cancel();
    panel.open = true;
    panel.toggleAttribute("data-closing", !opening);
    const full = panel.getBoundingClientRect().height;
    const end = opening ? full : full - panel.querySelector("p").getBoundingClientRect().height;
    const animation = panel.animate(
      { height: [start + "px", end + "px"] },
      { duration: opening ? 370 : 280, easing: "cubic-bezier(.22,.75,.18,1)" }
    );
    movement.current = animation;
    animation.onfinish = () => {
      if (movement.current !== animation) return;
      panel.open = opening;
      panel.removeAttribute("data-closing");
      movement.current = null;
    };
  }

  return <details id={id} ref={details}>
    <summary onClick={toggle}>{question}<Plus aria-hidden="true" /></summary>
    <p>{answer}</p>
  </details>;
}
