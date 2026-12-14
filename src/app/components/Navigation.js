"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useQuiet } from "./Motion";
import Brand from "./Brand";

const links = [
  ["/services", "Services"], ["/our-work", "Our work"], ["/about", "About"], ["/faq", "FAQs"],
];

// The middle bar follows two mirrored paths from the centre to the outer ring.
const menuArc = "M22 22 H2 C2 11 11 2 22 2 C33 2 42 11 42 22";

export default function Navigation() {
  const quiet = useQuiet();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const menu = useRef(null);
  function close() { setOpen(false); }

  useEffect(() => {
    if (!open) return;
    // WebKit can blur a link with no relatedTarget before dispatching a tap.
    // Use the pointer target to distinguish taps inside and outside the header.
    function onPointerDown(event) {
      if (!header.current?.contains(event.target)) close();
    }
    const mobile = window.matchMedia("(max-width: 800px)");
    document.addEventListener("pointerdown", onPointerDown);
    mobile.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      mobile.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <motion.header ref={header} className="masthead shell" initial={false}
      animate={{ y: quiet ? 0 : [-12, 0] }} onKeyDown={event => {
      if (event.key === "Escape" && open) { close(); toggle.current.focus(); }
    }} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <Brand onClick={close} />
      <nav ref={menu} aria-label="Main" id="site-nav" data-open={open}>
        {links.map(([href, name], index) => <Link key={href} href={href} onClick={close}
          style={{ "--menu-order": open ? index : links.length - 1 - index }}
          aria-current={pathname === href ? "page" : undefined}>{name}</Link>)}
      </nav>
      <div className="mast-actions">
        <Link className="button sky compact" href="/contact" onClick={close}>Let’s talk <ArrowUpRight /></Link>
        <button type="button" ref={toggle} className="menu-button" aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-nav" aria-expanded={open}
          onClick={() => {
            setOpen(!open);
            if (open) toggle.current.focus();
            else requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
          }}>
          <span className="menu-bars" aria-hidden="true"><span /><span /></span>
          <svg className="menu-ring" aria-hidden="true" viewBox="0 0 44 44" width="44" height="44"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={menuArc} />
            <path d={menuArc} transform="rotate(180 22 22)" />
          </svg>
        </button>
      </div>
    </motion.header>
  );
}
