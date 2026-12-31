import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2,
  Layers,
  Award,
  Zap,
  Music,
  Camera,
  Gamepad2,
  Compass,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { ABOUT, COLLABORATIONS, PROFILE } from '../data/portfolioData';

const STAT_ICONS = {
  code: Code2,
  layers: Layers,
  award: Award,
  zap: Zap,
};

const HOBBY_ICONS = {
  music: Music,
  camera: Camera,
  gamepad: Gamepad2,
  compass: Compass,
};

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frame;
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - pct, 3);
      setCount(Math.round(eased * value));
      if (pct < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dramatic Centered Heading (matches video reel frame 00:12) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            ABOUT <span className="gradient-text-violet">ME?</span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            A quick glimpse into who I am, what drives me, and how I build.
          </p>
        </motion.div>

        {/* Main 2-Column About Showcase */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Portrait with Circuit-Board Neon Backdrop (matches reel 00:14–00:16) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 p-2 shadow-2xl dark:border-white/10">
              {/* Circuit lines overlay glow */}
              <div className="pointer-events-none absolute inset-0 circuit-grid opacity-60" />
              <div className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-violet-500/30 blur-3xl" />

              {/* Decorative neon corner traces */}
              <svg
                className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-55"
                viewBox="0 0 400 480"
                fill="none"
              >
                <path
                  d="M0 90 H50 L74 114 V180"
                  stroke="url(#circuitCyan)"
                  strokeWidth="1.5"
                />
                <circle cx="74" cy="180" r="3" fill="#38bdf8" />
                <path
                  d="M400 340 H345 L320 315 V250"
                  stroke="url(#circuitViolet)"
                  strokeWidth="1.5"
                />
                <circle cx="320" cy="250" r="3" fill="#a855f7" />
                <defs>
                  <linearGradient id="circuitCyan" x1="0" y1="90" x2="74" y2="180">
                    <stop stopColor="#38bdf8" stopOpacity="0" />
                    <stop offset="1" stopColor="#38bdf8" />
                  </linearGradient>
                  <linearGradient id="circuitViolet" x1="400" y1="340" x2="320" y2="250">
                    <stop stopColor="#a855f7" stopOpacity="0" />
                    <stop offset="1" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-10 overflow-hidden rounded-2xl">
                <img
                  src={PROFILE.aboutPortrait}
                  alt={PROFILE.fullName}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050508]/90 via-[#050508]/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="text-[11px] text-cyan-300/90">{PROFILE.location}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open to Connect
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Who am I Card + Stats + Hobbies */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            {/* Who am I Glass Card */}
            <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-violet-500 dark:text-violet-400" />
                <h3 className="font-display text-2xl font-bold text-violet-600 dark:text-violet-400">
                  Who am I?
                </h3>
              </div>
              <div className="space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {ABOUT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* 4 Animated Stat Counter Cards */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {ABOUT.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.icon] || Code2;
                return (
                  <div
                    key={stat.label}
                    className="glass-card glass-card-hover flex flex-col items-center justify-center rounded-2xl px-3 py-5 text-center"
                  >
                    <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/12 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Hobbies Row */}
            <div>
              <h4 className="mb-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                Hobbies & Interests
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT.hobbies.map((hobby) => {
                  const Icon = HOBBY_ICONS[hobby.icon] || Compass;
                  return (
                    <div
                      key={hobby.label}
                      className="glass-card glass-card-hover flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <Icon className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                      {hobby.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Collaboration Strip (inspired by "My Creative Companions" in reel 00:20) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mt-20"
        >
          <h3 className="mb-7 text-center font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Let&apos;s <span className="gradient-text-violet">Collaborate</span>
          </h3>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
            {COLLABORATIONS.map((item) => (
              <div
                key={item.id}
                className="glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-gradient-to-br ${item.accent} blur-2xl`}
                />
                <div className="relative z-10 flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/15 to-cyan-500/15 font-display text-lg font-bold text-violet-600 dark:text-cyan-300">
                    {PROFILE.brandInitials}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-base font-bold text-violet-600 dark:text-violet-300">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                    <a
                      href={item.link}
                      target={item.link.startsWith('http') ? '_blank' : undefined}
                      rel={item.link.startsWith('http') ? 'noreferrer' : undefined}
                      className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 transition hover:gap-2 dark:text-cyan-400"
                    >
                      {item.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
