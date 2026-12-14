"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useQuiet } from "./Motion";
import Brand from "./Brand";

const links = [
  ["/services", "Services"], ["/our-work", "Our work"], ["/about", "About"], ["/#faq", "FAQs"],
];

export default function Navigation() {
  const quiet = useQuiet();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menu = useRef(null);
  function close() { setOpen(false); }
  return (
    <motion.header className="masthead shell" initial={false}
      animate={{ y: quiet ? 0 : [-12, 0] }} onKeyDown={event => {
      if (event.key === "Escape" && open) { close(); toggle.current.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <Brand onClick={close} />
      <motion.nav initial={false}
        animate={{ opacity: open && !quiet ? [0.3, 1] : 1 }}
        transition={{ duration: 0.24 }} ref={menu} aria-label="Main" id="site-nav" data-open={open}>
        {links.map(([href, name]) => <Link key={href} href={href} onClick={close}
          aria-current={pathname === href ? "page" : undefined}>{name}</Link>)}
      </motion.nav>
      <div className="mast-actions">
        <Link className="button sky compact" href="/contact" onClick={close}>Let’s talk <ArrowUpRight /></Link>
        <button ref={toggle} className="menu-button" aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-nav" aria-expanded={open} onClick={() => {
            setOpen(!open);
            if (!open) requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
          }}><motion.span key={String(open)} initial={quiet ? false : { rotate: -45 }}
            animate={{ rotate: 0 }} transition={{ duration: 0.22 }}>{open ? <X /> : <Menu />}</motion.span></button>
      </div>
    </motion.header>
  );
}
