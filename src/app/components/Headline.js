"use client";

import { motion, useSpring } from "motion/react";
import { ease, useQuiet } from "./Motion";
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
  const quiet = useQuiet();
  const x = useSpring(0, { stiffness: 155, damping: 19 });
  const y = useSpring(0, { stiffness: 155, damping: 19 });
  function move(event) {
    if (event.pointerType !== "mouse" || quiet) return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) * 2 / box.width - 1);
    y.set((event.clientY - box.top) * 2 / box.height - 1);
  }
  function line(index) {
    return {
      initial: false,
      animate: quiet ? { y: 0 } : { y: [30, 0] },
      transition: { duration: 0.74, ease, delay: index * 0.075 },
    };
  }
  return <section className="hero" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <motion.h1 style={{ "--x": x, "--y": y }}>
      <motion.span {...line(0)}>Get found.</motion.span>{" "}
      <motion.span {...line(1)}>Rank <span className="hero-symbol browser-symbol"><BrowserSymbol /></span> higher.</motion.span>{" "}
      <motion.span {...line(2)}>Never miss a <span className="hero-symbol chat-symbol"><WhatsApp size="100%" /></span> lead.</motion.span>
    </motion.h1>
    {children}
  </section>;
}
