"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { ease, Reveal, Swap, useQuiet } from "./Motion";

export default function Spotlight({ slides }) {
  const [index, setIndex] = useState(0);
  const quiet = useQuiet();
  const slide = slides[index];
  function advance(direction) {
    setIndex(current => (current + direction + slides.length) % slides.length);
  }
  return <Reveal as="section" className="shell section spotlight" aria-label="Selected work">
    <AnimatePresence initial={false}>
      <motion.div key={slide.slug} className="spot-image"
        initial={{ opacity: 0, scale: quiet ? 1 : 1.06 }} animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }} transition={{ duration: quiet ? 0 : 0.56, ease }}>
        <Image src={slide.image} fill alt={slide.imageAlt} sizes="(max-width: 1600px) 90vw, 1440px" />
      </motion.div>
    </AnimatePresence>
    <div className="spot-label">Selected work <span>/</span> {slide.group}</div>
    <div className="spot-caption">
      <div aria-live="polite" aria-atomic="true">
        <Swap key={slide.slug}>
          <h2>{slide.client}</h2>
          <p>{slide.serviceDescription}</p>
          <Link className="text-link" href={`/our-work/${slide.slug}`}>View project <ArrowUpRight /></Link>
        </Swap>
      </div>
      <div className="spot-buttons">
        <span>{index + 1} / {slides.length}</span>
        <motion.button whileTap={{ scale: 0.94 }} aria-label="Previous project" onClick={() => advance(-1)}><ArrowLeft /></motion.button>
        <motion.button whileTap={{ scale: 0.94 }} aria-label="Next project" onClick={() => advance(1)}><ArrowRight /></motion.button>
      </div>
    </div>
  </Reveal>;
}
