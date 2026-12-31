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
import PremiumCard from './PremiumCard';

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
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
            Profile &amp; Philosophy
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            About <span className="gradient-text-gold">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Portrait framed harmoniously in charcoal & warm gold */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <PremiumCard maxTilt={5} className="mx-auto max-w-md rounded-3xl p-2.5 shadow-2xl">
              <div className="relative overflow-hidden rounded-2xl bg-[#0b0d12]">
                <img
                  src={PROFILE.aboutPortrait}
                  alt={PROFILE.fullName}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090c]/92 via-[#08090c]/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="text-[11px] text-[#ecd79e]">{PROFILE.location}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </span>
                </div>
              </div>
            </PremiumCard>
          </motion.div>

          {/* Right: Who am I Card + Stats + Hobbies */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <PremiumCard maxTilt={3.5} className="rounded-3xl p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#b89046] dark:text-[#d4af6a]" />
                <h3 className="font-display text-2xl font-bold text-[#9a7228] dark:text-[#ecd79e]">
                  Who am I?
                </h3>
              </div>
              <div className="space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                {ABOUT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </PremiumCard>

            {/* 4 Animated Stat Counter Cards with 3D Tilt & Spotlight */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {ABOUT.stats.map((stat) => {
                const Icon = STAT_ICONS[stat.icon] || Code2;
                return (
                  <PremiumCard
                    key={stat.label}
                    maxTilt={8}
                    className="flex flex-col items-center justify-center rounded-2xl px-3 py-5 text-center"
                  >
                    <div className="flex flex-col items-center">
                      <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#e0be70]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <p className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  </PremiumCard>
                );
              })}
            </div>

            {/* Hobbies Row */}
            <div>
              <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hobbies &amp; Interests
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {ABOUT.hobbies.map((hobby) => {
                  const Icon = HOBBY_ICONS[hobby.icon] || Compass;
                  return (
                    <div
                      key={hobby.label}
                      className="glass-card glass-card-hover flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#b89046] dark:text-[#d4af6a]" />
                      {hobby.label}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Collaboration Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mt-20"
        >
          <h3 className="mb-8 text-center font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Let&apos;s <span className="gradient-text-gold">Collaborate</span>
          </h3>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
            {COLLABORATIONS.map((item) => (
              <PremiumCard key={item.id} maxTilt={5} className="rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d4af6a]/35 bg-[#d4af6a]/10 font-display text-sm font-bold text-[#9a7228] dark:text-[#e6c982]">
                    {PROFILE.brandInitials}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-[#9a7228] dark:text-[#d4af6a]">
                      {item.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                    <a
                      href={item.link}
                      target={item.link.startsWith('http') ? '_blank' : undefined}
                      rel={item.link.startsWith('http') ? 'noreferrer' : undefined}
                      className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#9a7228] transition hover:gap-2 dark:text-[#ecd79e]"
                    >
                      {item.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </PremiumCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
