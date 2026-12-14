"use client";

import { motion } from "motion/react";
import { useQuiet, ease } from "./Motion";

export default function Flight() {
  const quiet = useQuiet();
  return (
    <svg className="flight" viewBox="0 0 360 118" fill="none" aria-hidden="true">
      <motion.path d="M2 92C74 145 178 75 148 47C115 17 80 102 178 92C214 88 228 68 260 51"
        stroke="#4789c8" strokeWidth="1.8" strokeLinecap="round"
        initial={false} whileInView={quiet ? undefined : { pathLength: [0,1] }}
        transition={{ duration: 1.3, ease }} viewport={{ once: true }} />
      <motion.g initial={false} viewport={{ once: true }}
        whileInView={quiet ? undefined : { x: [-63,0], y: [24,0], rotate: [14,-3,0] }}
        transition={{ duration: 1.1, ease }}>
        <path d="M253 34L352 6L314 83L291 56L277 73L275 47Z" fill="white" stroke="#2266a8" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M275 47L352 6L285 53L277 73Z" fill="#81bffd" stroke="#2266a8" strokeWidth="2.3" strokeLinejoin="round"/>
        <path d="M285 53L352 6L314 83Z" fill="#b6dfff" stroke="#2266a8" strokeWidth="2.3" strokeLinejoin="round"/>
      </motion.g>
    </svg>
  );
}
