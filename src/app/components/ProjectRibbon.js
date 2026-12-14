"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform, wrap } from "motion/react";
import { useQuiet } from "./Motion";

function Sample({ project, index, position, count, active }) {
  // Wrap the card at the end of the arc while it's outside the viewport.
  const transform = useTransform(position, current => {
    const offset = wrap(-count / 2, count / 2, index - current);
    return `translate(${offset * 106}%, ${offset * offset * 8}%) rotate(${offset * 5}deg)`;
  });
  return <motion.div className="ribbon-slot" style={{ transform }}>
    <Link href={`/our-work/${project.slug}`} className="sample" draggable={false} tabIndex={active ? 0 : -1}
      aria-label={`View ${project.client} website project`}>
      <Image src={project.preview} alt={`${project.client} homepage`} fill loading={active ? "eager" : "lazy"}
        sizes="(max-width: 580px) 62vw, (max-width: 900px) 39vw, 29vw" />
    </Link>
  </motion.div>;
}

export default function ProjectRibbon({ slides }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const quiet = useQuiet();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spread = useTransform(scrollYProgress, [0, 0.55, 1], [0.95, 1.02, 1.055]);
  const count = slides.length;
  const [active, setActive] = useState(Math.floor(count / 2));
  const travel = useMotionValue(active);
  const offset = useMotionValue(0);
  const offsetTarget = useRef(0);
  const position = useTransform(() => travel.get() + offset.get());
  const [playback, setPlayback] = useState(null);
  const [focused, setFocused] = useState(false);
  const swiped = useRef(false);
  const playing = playback ?? !quiet;
  const autoplay = playing && !focused && visible;

  useMotionValueEvent(position, "change", value => {
    const nearest = wrap(0, count, Math.round(value));
    if (nearest !== active) setActive(nearest);
  });

  // One linear pass covers exactly one loop of the arc. All cards are in the
  // same place on its last and first frames, even after a swipe or pause.
  useEffect(() => {
    if (!autoplay) return;
    const loop = animate(travel, travel.get() + count, {
      duration: count * 5.5, ease: "linear", repeat: Infinity,
    });
    return () => loop.stop();
  }, [autoplay, count, travel]);

  function step(direction) {
    // Move the cards relative to the live track so manual controls never
    // restart the loop or stop it on the next project.
    const phase = travel.get();
    const target = phase + offsetTarget.current;
    offsetTarget.current = Math.round(target) + direction - phase;
    if (quiet) offset.jump(offsetTarget.current);
    else animate(offset, offsetTarget.current, { duration: 0.62, ease: [0.22, 0.75, 0.18, 1] });
  }

  return <section className="ribbon" aria-label="Featured websites" aria-roledescription="carousel"
    onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        if (ref.current.contains(event.target)) {
          const next = wrap(0, slides.length, active + direction);
          ref.current.querySelectorAll(".sample")[next].focus({ preventScroll: true });
        }
        step(direction);
      }
    }}>
    <motion.div ref={ref} className="ribbon-track"
      onFocus={event => setFocused(event.target.matches(":focus-visible"))} onBlur={() => setFocused(false)}
      onPointerDown={() => { swiped.current = false; }}
      onPan={(_, info) => { if (Math.abs(info.offset.x) > 12) swiped.current = true; }}
      onPanEnd={(_, { offset }) => {
        if (Math.abs(offset.x) > 36 && Math.abs(offset.x) > Math.abs(offset.y)) step(offset.x < 0 ? 1 : -1);
      }}
      onClickCapture={event => { if (event.detail && swiped.current) event.preventDefault(); }}>
      <motion.div className="ribbon-inner" style={{ scale: quiet ? 1 : spread }}>
        {slides.map((project, index) => <Sample key={project.slug} project={project} index={index}
          active={index === active} position={position} count={slides.length} />)}
      </motion.div>
    </motion.div>
    <div className="ribbon-controls">
      <button type="button" aria-label="Previous website" onClick={() => step(-1)}><ArrowLeft /></button>
      <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        onClick={() => setPlayback(!playing)}>{playing ? <Pause /> : <Play />}</button>
      <button type="button" aria-label="Next website" onClick={() => step(1)}><ArrowRight /></button>
      <span className="sr-only" aria-live={autoplay ? "off" : "polite"}>{slides[active].client}</span>
      <Link className="text-link" href="/our-work">Explore our work <ArrowUpRight /></Link>
    </div>
  </section>;
}
