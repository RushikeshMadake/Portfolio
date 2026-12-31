import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Minimal, bold executive hero:
 * Strictly Name (5× click easter egg), Role Typing Effect, One Tagline, 2 Buttons, and Photo.
 */
export default function HeroSection({ onNameClick }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fullText = PROFILE.rotatingRoles[roleIdx];
    const speed = deleting ? 26 : 52;

    const timer = setTimeout(() => {
      if (!deleting && displayed.length < fullText.length) {
        setDisplayed(fullText.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === fullText.length) {
        setTimeout(() => setDeleting(true), 1750);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(fullText.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIdx]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: Strictly Name, Role Typing, One Tagline, 2 Buttons */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <motion.h1
            onClick={onNameClick}
            whileTap={{ scale: 0.985 }}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            title="Click me"
            className="cursor-pointer select-none font-display text-5xl font-bold leading-[1.03] tracking-tight gradient-text sm:text-6xl md:text-7xl xl:text-[82px]"
          >
            {PROFILE.fullName}
          </motion.h1>

          {/* Role Typing Effect */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 flex h-8 items-center justify-center font-mono text-base font-medium text-[#9a7228] dark:text-[#e0be70] sm:text-lg lg:justify-start"
          >
            <span>{displayed}</span>
            <span className="ml-1 inline-block h-5 w-[2px] animate-blink bg-[#b89046] dark:bg-[#ecd79e]" />
          </motion.div>

          {/* Single Crisp Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* Exactly 2 Clean CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('projects')}
              className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-8 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-[#b89046] hover:text-[#9a7228] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-[#d4af6a]/70 dark:hover:text-[#ecd79e]"
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </div>

        {/* Right: Clean Bold Portrait with Subtle Champagne-Gold Rim Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 relative flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="group relative w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[500px]">
            {/* Refined warm champagne-gold back rim glow */}
            <div className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#b89046]/25 via-[#d4af6a]/18 to-transparent blur-[68px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative aspect-square w-full overflow-hidden">
              <img
                src={PROFILE.heroCutoutBw}
                alt={`${PROFILE.fullName} monochrome portrait`}
                className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition-opacity duration-500 group-hover:opacity-0"
              />
              <img
                src={PROFILE.heroCutoutColor}
                alt={`${PROFILE.fullName} portrait`}
                className="absolute inset-0 z-10 h-full w-full object-contain object-bottom opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/70 bg-white/50 text-slate-600 transition hover:border-[#d4af6a] hover:text-[#9a7228] dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-400 dark:hover:border-[#d4af6a]/60 dark:hover:text-[#ecd79e]"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}
