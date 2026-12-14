"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { motion, MotionConfig } from "motion/react";

export const ease = [0.2, 0.75, 0.2, 1];
const QuietContext = createContext(true);
const preference = "(prefers-reduced-motion: reduce)";
const readPreference = () => window.matchMedia(preference).matches;
function watchPreference(update) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

// Keep the server output readable and react to a change in preference mid-session.
export function useQuiet() {
  return useContext(QuietContext);
}

export function SiteMotion({ children }) {
  const quiet = useSyncExternalStore(watchPreference, readPreference, () => true);
  return <QuietContext.Provider value={quiet}>
    <MotionConfig reducedMotion="user" transition={quiet ? { duration: 0 } : { duration: 0.55, ease }}>
      {children}
    </MotionConfig>
  </QuietContext.Provider>;
}

const tags = {
  section: motion.section, article: motion.article, header: motion.header,
  footer: motion.footer, div: motion.div, figure: motion.figure, h2: motion.h2,
};

export function Reveal({ as = "div", delay = 0, children, ...props }) {
  const quiet = useQuiet();
  const Element = tags[as];
  return <Element {...props} initial={false} viewport={{ once: true, margin: "0px 0px -4% 0px" }}
    whileInView={quiet ? undefined : { y: [26, 0], opacity: [0.45, 1] }}
    transition={{ duration: quiet ? 0 : 0.67, ease, delay: quiet ? 0 : delay }}>
    {children}
  </Element>;
}

// Keyed replacements for interactive examples and the enquiry steps.
export function Swap({ as = "div", direction = 1, children, ...props }) {
  const quiet = useQuiet();
  const Element = tags[as];
  return <Element {...props} initial={quiet ? false : { x: 16 * direction, opacity: 0.2 }}
    animate={{ x: 0, opacity: 1 }} transition={{ duration: quiet ? 0 : 0.34, ease }}>
    {children}
  </Element>;
}
