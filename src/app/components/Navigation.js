"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand";

const links = [
  ["/services", "Services"], ["/our-work", "Our work"], ["/about", "About"], ["/#faq", "FAQs"],
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menu = useRef(null);
  function close() { setOpen(false); }
  return (
    <header className="masthead shell" onKeyDown={event => {
      if (event.key === "Escape" && open) { close(); toggle.current.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <Brand onClick={close} />
      <nav ref={menu} aria-label="Main" id="site-nav" data-open={open}>
        {links.map(([href, name]) => <Link key={href} href={href} onClick={close}
          aria-current={pathname === href ? "page" : undefined}>{name}</Link>)}
      </nav>
      <div className="mast-actions">
        <Link className="button sky compact" href="/contact" onClick={close}>Let’s talk <ArrowUpRight /></Link>
        <button ref={toggle} className="menu-button" aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-nav" aria-expanded={open} onClick={() => {
            setOpen(!open);
            if (!open) requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
          }}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
