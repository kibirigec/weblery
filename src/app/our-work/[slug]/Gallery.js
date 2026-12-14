"use client";

import { useState } from "react";

export default function Gallery({ client, gallery }) {
  const [index, setIndex] = useState(0);
  const item = gallery[index];
  if (item.mediaType === "video") {
    return <video className="project-video" controls playsInline preload="none" poster={item.poster}
      aria-label={`${client} storefront walkthrough`} src={item.src} />;
  }
  return <div className="gallery">
    <div className="gallery-tools">
      <span>Scroll to explore</span>
      {gallery.map(({ type }, i) =>
        <button key={type} aria-pressed={index === i} onClick={() => setIndex(i)}>{type}</button>
      )}
    </div>
    <div key={item.type} className={`gallery-frame ${item.type}`} tabIndex={0} role="region" aria-label={`${client} ${item.type} website preview`}>
      <img loading="lazy" src={item.src} alt={`Full ${item.type} page for ${client}`} />
    </div>
  </div>;
}
