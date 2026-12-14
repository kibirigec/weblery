"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, useQuiet } from "./Motion";

export default function PortfolioGrid({ cards }) {
  const [filter, setFilter] = useState("All");
  const quiet = useQuiet();
  const shown = cards.filter(card => filter === "All" || card.group === filter);
  return <section className="shell section">
    <div className="work-filters" role="group" aria-label="Filter projects">
      {["All", "Hospitality", "Retail", "Services"].map(group => (
        <button key={group} aria-pressed={group === filter} onClick={() => setFilter(group)}>
          {group === filter && <motion.span layoutId="work-filter" transition={{ duration: quiet ? 0 : 0.28 }} />}
          {group}
        </button>
      ))}
    </div>
    <p className="sr-only" aria-live="polite">{shown.length} projects</p>
    <div className="work-grid">
      {shown.map(({ slug, image, imageAlt, client, serviceDescription }, i) => (
        <motion.article key={slug} layout={quiet ? false : "position"} transition={{ duration: 0.45 }}>
          <Reveal delay={i % 2 * 0.07}>
            <Link href={`/our-work/${slug}`} className="project">
              <div className="project-image">
                <Image src={image} alt={imageAlt} fill loading={i === 0 ? "eager" : "lazy"} sizes="(max-width: 800px) 92vw, (max-width: 1400px) 44vw, 620px" />
              </div>
              <h2>{client} <ArrowUpRight /></h2>
              <p>{serviceDescription}</p>
            </Link>
          </Reveal>
        </motion.article>
      ))}
    </div>
  </section>;
}
