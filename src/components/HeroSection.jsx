import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Briefcase,
  Mail,
  Linkedin,
  Github,
  Instagram,
  Code2,
  ArrowDown,
  FileText,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fullText = PROFILE.rotatingRoles[roleIdx];
    const speed = deleting ? 28 : 55;

    const timer = setTimeout(() => {
      if (!deleting && displayed.length < fullText.length) {
        setDisplayed(fullText.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === fullText.length) {
        setTimeout(() => setDeleting(true), 1700);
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
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-12 hero-glow"
    >
      {/* Subtle decorative radial lights */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px] dark:bg-violet-600/20" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Column: Text Content */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-2xl font-semibold text-slate-800 dark:text-slate-100 sm:text-3xl md:text-4xl"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mt-1 font-display text-4xl font-bold leading-[1.06] tracking-tight gradient-text sm:text-6xl xl:text-[68px]"
          >
            {PROFILE.displayName}
          </motion.h1>

          {/* Animated Typing Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 flex h-7 items-center font-mono text-sm text-slate-600 dark:text-slate-300 sm:text-base"
          >
            <span>{displayed}</span>
            <span className="ml-1 inline-block h-5 w-[2px] animate-blink bg-violet-500 dark:bg-cyan-400" />
          </motion.div>

          {/* Short Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* Role Pill Tags */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {PROFILE.rolePills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-slate-200 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-violet-400/50 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                {pill}
              </span>
            ))}
          </motion.div>

          {/* Info Micro-Cards Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <div className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                <Briefcase className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Expertise
                </p>
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {PROFILE.expertise}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-card glass-card-hover flex items-center gap-3 rounded-xl px-3.5 py-2.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Contact
                </p>
                <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {PROFILE.email}
                </p>
              </div>
            </a>
          </motion.div>

          {/* Bottom Social + Actions Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5"
          >
            <div>
              <p className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Connect with me
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-violet-400/60 dark:hover:text-violet-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <button
                  onClick={() => scrollTo('contact')}
                  aria-label="Send a Message"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-400/60 hover:text-indigo-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
                >
                  <Send className="h-4 w-4" />
                </button>
                {PROFILE.githubUrl && (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {PROFILE.instagramUrl && (
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-400/60 hover:text-pink-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                See what I&apos;m doing
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => scrollTo('projects')}
                  className="flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-violet-400/60 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-cyan-400/60"
                >
                  <Code2 className="h-3.5 w-3.5 text-violet-500 dark:text-cyan-400" />
                  Projects
                </button>
                <button
                  onClick={() => scrollTo('resume')}
                  className="flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 transition hover:-translate-y-0.5 hover:border-violet-400/60 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-violet-400/60"
                >
                  <FileText className="h-3.5 w-3.5 text-indigo-500 dark:text-violet-400" />
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Dramatic Studio Monochrome Cutout Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
          className="order-1 relative flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="group relative w-full max-w-[340px] sm:max-w-[430px] lg:max-w-[500px]">
            {/* Soft neon rim aura behind portrait */}
            <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-500/20 to-cyan-400/25 blur-[65px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative aspect-square w-full overflow-hidden">
              {/* Monochrome studio cutout (matches the uploaded video reel) */}
              <img
                src={PROFILE.heroCutoutBw}
                alt={`${PROFILE.fullName} monochrome studio portrait`}
                className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_0_45px_rgba(99,102,241,0.18)] transition-opacity duration-500 group-hover:opacity-0"
              />
              {/* Subtle full-color reveal on hover */}
              <img
                src={PROFILE.heroCutoutColor}
                alt={`${PROFILE.fullName} studio portrait`}
                className="absolute inset-0 z-10 h-full w-full object-contain object-bottom opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Cue */}
      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-white/50 text-slate-600 transition hover:border-violet-400 hover:text-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}
