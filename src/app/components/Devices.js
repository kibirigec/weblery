"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useQuiet } from "./Motion";

export function Devices({ client, desktop, mobile }) {
  const ref = useRef(null);
  const quiet = useQuiet();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const angle = useTransform(scrollYProgress, [0, 1], [-7, 0]);
  return <div ref={ref} className="device-pair">
    <motion.div className="web-screen" style={{ rotate: quiet ? -4 : angle }}>
      <Image src={desktop} alt={`${client} desktop homepage`} fill sizes="(max-width: 800px) 72vw, 39vw" />
    </motion.div>
    <motion.div className="phone" style={{ y: quiet ? 0 : lift, rotate: 6 }}>
      <Image src={mobile} alt={`${client} mobile homepage`} fill sizes="(max-width: 800px) 20vw, 11vw" />
    </motion.div>
  </div>;
}

export function RibbonMotion({ children }) {
  const ref = useRef(null);
  const quiet = useQuiet();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spread = useTransform(scrollYProgress, [0, 0.55, 1], [0.95, 1.02, 1.055]);
  return <motion.div ref={ref} className="ribbon-inner" style={{ scale: quiet ? 1 : spread }}>
    {children}
  </motion.div>;
}
