import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;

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
          setTimeout(() => onComplete?.(), 550);
        }, 280);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    setTimeout(() => onComplete?.(), 300);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          onClick={handleSkip}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030306] px-6 text-center cursor-pointer select-none"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/15 blur-[110px]" />
            <div className="absolute left-1/2 top-1/2 h-[220px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[90px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            <h1 className="font-display text-3xl font-bold tracking-[0.14em] text-white sm:text-5xl md:text-6xl drop-shadow-[0_0_28px_rgba(255,255,255,0.28)]">
              WELCOME TO MY WORLD
            </h1>

            {/* Progress bar with rotating globe indicator */}
            <div className="mt-8 w-full max-w-md">
              <div className="relative flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-white shadow-[0_0_18px_rgba(56,189,248,0.55)]"
                >
                  <Globe className="h-4 w-4" />
                </motion.div>

                <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <span className="w-10 text-right font-mono text-xs text-slate-400">
                  {progress}%
                </span>
              </div>

              <div className="mt-4 h-5 overflow-hidden">
                <motion.p
                  key={msgIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="font-mono text-xs tracking-wide text-slate-400"
                >
                  {PROFILE.preloaderMessages[msgIdx]}
                </motion.p>
              </div>
            </div>

            <span className="mt-10 text-[11px] uppercase tracking-[0.2em] text-slate-600">
              Click anywhere to skip
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
