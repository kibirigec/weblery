'use client';

import { motion } from 'framer-motion';
import { useIsInternationalMarket } from '../../lib/market';

export default function ClayHero() {
  const isUS = useIsInternationalMarket();

  return (
    <section id="home-hero" className="relative min-h-[40vh] md:min-h-[90vh] flex flex-col justify-center overflow-hidden bg-[var(--bg-page)] pt-32 pb-12 md:pt-20 md:pb-0">
      <div className="w-full relative z-10 global-padding">
        <div className="max-w-[100%]">
          <motion.h1
            className="hero-title text-display-m md:text-7xl! text-black text-left leading-tight! tracking-tighter! md:leading-[1.1]!"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Weblery is a {isUS ? "remote-first" : "branding"}{" "}
            <br className="hidden md:block" />
            <br className="block md:hidden" />
            {isUS ? "branding & UX design agency" : "and UX design agency"}
          </motion.h1>
          <p className="mt-8 max-w-2xl text-body-m md:text-body text-[var(--text-secondary)]">
            Based in Kampala, Uganda, we design websites, manage social media, build AI automations and create 3D visuals. We work remotely with businesses in Uganda, the United States and the UAE.
          </p>
        </div>
      </div>

      {/* Abstract 3D-like Element (CSS Gradient Sphere) */}
      <motion.div
        className="hero-orb hero-orb-gradient absolute right-[-10%] top-[20%] w-[30rem] h-[30rem] md:w-[45rem] md:h-[45rem] rounded-full blur-3xl opacity-80 pointer-events-none"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Floating gradient accent */}
        <div className="orb-accent-1 absolute top-[20%] right-[20%] w-32 h-32 bg-orange-400 rounded-full blur-2xl opacity-60 mix-blend-multiply animate-pulse"></div>
        <div className="orb-accent-2 absolute bottom-[20%] left-[20%] w-40 h-40 bg-purple-300 rounded-full blur-2xl opacity-50 mix-blend-multiply"></div>
      </motion.div>
    </section>
  );
}
