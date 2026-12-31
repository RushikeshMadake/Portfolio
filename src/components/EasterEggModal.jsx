import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Award } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function EasterEggModal({ open, onClose, auraMode, onToggleAura }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const dist = 120 + (i % 4) * 55;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          size: 4 + (i % 3) * 3,
          delay: (i % 5) * 0.04,
        };
      }),
    [],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          {/* Radial golden spark burst */}
          <div className="pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 1.15, delay: s.delay, ease: 'easeOut' }}
                style={{ width: s.size, height: s.size }}
                className="absolute rounded-full bg-gradient-to-tr from-[#b89046] to-[#f7ecd0] shadow-[0_0_12px_rgba(212,175,106,0.9)]"
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative w-full max-w-md overflow-hidden rounded-3xl border border-[#d4af6a]/45 p-7 text-center shadow-[0_0_60px_-15px_rgba(212,175,106,0.45)]"
          >
            <button
              onClick={onClose}
              aria-label="Close secret modal"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-[#d4af6a] dark:border-white/15 dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#c9a152] to-[#f0d59b] text-[#0b0d12] shadow-lg">
              <Award className="h-7 w-7" />
            </div>

            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#b89046] dark:text-[#e0be70]">
              Secret Unlocked • 5× Tap
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Curious Mind Detected!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              You found the hidden easter egg inside <strong className="text-slate-900 dark:text-[#ecd79e]">{PROFILE.fullName}&apos;s</strong> portfolio. Great developers always inspect the details — thanks for stopping by!
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                onClick={onToggleAura}
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {auraMode ? 'Disable Golden Aura' : 'Enable Golden Aura'}
              </button>
              <button
                onClick={onClose}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#d4af6a] dark:border-white/15 dark:text-slate-200"
              >
                Continue Exploring
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
