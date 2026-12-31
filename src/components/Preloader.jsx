import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      const nextMsg = Math.min(
        PROFILE.preloaderMessages.length - 1,
        Math.floor((pct / 100) * PROFILE.preloaderMessages.length),
      );
      setMsgIdx(nextMsg);

      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setTimeout(() => onComplete?.(), 520);
        }, 240);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    setTimeout(() => onComplete?.(), 260);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          onClick={handleSkip}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a] px-6 text-center cursor-pointer select-none"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af6a]/[0.08] blur-[120px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-xl flex-col items-center"
          >
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4af6a]/40 bg-[#d4af6a]/10 font-display text-sm font-bold tracking-widest text-[#e6c982]">
              {PROFILE.brandInitials}
            </span>

            <h1 className="font-display text-2xl font-bold tracking-[0.18em] text-white sm:text-4xl md:text-5xl">
              WELCOME TO MY WORLD
            </h1>

            <div className="mt-8 w-full max-w-sm">
              <div className="flex items-center gap-3">
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#9a7228] via-[#d4af6a] to-[#f7ecd0] shadow-[0_0_12px_rgba(212,175,106,0.65)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] text-[#e0be70]">
                  {progress}%
                </span>
              </div>

              <div className="mt-3.5 h-5 overflow-hidden">
                <motion.p
                  key={msgIdx}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-[11px] tracking-wide text-slate-400"
                >
                  {PROFILE.preloaderMessages[msgIdx]}
                </motion.p>
              </div>
            </div>

            <span className="mt-10 text-[10px] uppercase tracking-[0.24em] text-slate-600">
              Click anywhere to skip
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
