"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Reveal, Swap, useQuiet } from "../../components/Motion";

export default function Gallery({ client, gallery }) {
  const quiet = useQuiet();
  const [index, setIndex] = useState(0);
  const item = gallery[index];
  if (item.mediaType === "video") {
    return <Reveal><video className="project-video" controls playsInline preload="none" poster={item.poster}
      aria-label={`${client} storefront walkthrough`} src={item.src} /></Reveal>;
  }
  return <Reveal className="gallery">
    <div className="gallery-tools">
      <span>Scroll to explore</span>
      {gallery.map(({ type }, i) =>
        <button key={type} aria-pressed={index === i} onClick={() => setIndex(i)}>
          {i === index && <motion.span layoutId="gallery-mode" transition={{ duration: quiet ? 0 : 0.28 }} />}
          {type}
        </button>
      )}
    </div>
    <Swap key={item.type} direction={index === 0 ? -1 : 1} className={`gallery-frame ${item.type}`} tabIndex={0} role="region" aria-label={`${client} ${item.type} website preview`}>
      <img loading="lazy" decoding="async" width={item.width} height={item.height} src={item.src} alt={`Full ${item.type} page for ${client}`} />
    </Swap>
  </Reveal>;
}
