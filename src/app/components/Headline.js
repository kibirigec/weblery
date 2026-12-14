"use client";

import { useRef } from "react";
import WhatsApp from "./WhatsApp";

function BrowserSymbol() {
  return (
    <svg aria-hidden="true" viewBox="0 0 110 90" fill="none">
      <defs>
        <linearGradient id="rim" x2="0" y2="1">
          <stop stopColor="#a2e0ff"/><stop offset=".38" stopColor="#57adff"/><stop offset="1" stopColor="#1e70ec"/>
        </linearGradient>
        <linearGradient id="glass" x2=".4" y2="1">
          <stop stopColor="#effbff"/><stop offset="1" stopColor="#addaff"/>
        </linearGradient>
      </defs>
      <rect y="6" x="3" width="104" height="82" rx="16" fill="#3072d2"/>
      <rect y="2" x="3" width="104" height="83" rx="16" fill="url(#rim)" stroke="#6bb5ff" strokeWidth="1.5"/>
      <path d="M6 18Q6 5 20 5H90Q102 5 104 17" stroke="white" strokeOpacity=".58" strokeWidth="2"/>
      <g fill="white"><circle cx="17" cy="15" r="3.4"/><circle cx="28" cy="15" r="3.4"/><circle cx="39" cy="15" r="3.4"/></g>
      <rect x="9" y="25" width="92" height="54" rx="9" fill="url(#glass)" stroke="#e0f5ff" strokeWidth="2"/>
      <g stroke="#2382f3" strokeWidth="3.2" strokeLinecap="round">
        <circle cx="55" cy="52" r="20"/>
        <ellipse cx="55" cy="52" rx="9.5" ry="20"/>
        <path d="M35 52H75M39 40Q55 47 71 40M39 64Q55 57 71 64"/>
      </g>
    </svg>
  );
}

export default function Headline({ children }) {
  const headline = useRef(null);
  function move(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    headline.current.style.setProperty("--x", (event.clientX - box.left) * 2 / box.width - 1);
    headline.current.style.setProperty("--y", (event.clientY - box.top) * 2 / box.height - 1);
  }
  function reset() {
    headline.current.style.removeProperty("--x");
    headline.current.style.removeProperty("--y");
  }
  return <section className="hero" onPointerMove={move} onPointerLeave={reset}>
    <h1 ref={headline}>
      <span>Get found.</span>{" "}
      <span>Rank <span className="hero-symbol browser-symbol"><BrowserSymbol /></span> higher.</span>{" "}
      <span>Never miss a <span className="hero-symbol chat-symbol"><WhatsApp size="100%" /></span> lead.</span>
    </h1>
    {children}
  </section>;
}
