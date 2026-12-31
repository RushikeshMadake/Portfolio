import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function FloatingControls() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct);
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - scrollPct * circumference;

  return (
    <div className="no-print">
      {/* Back-to-Top Button with circular scroll progress ring */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="glass-card fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full shadow-2xl transition hover:border-[#d4af6a]/60 sm:bottom-6 sm:right-6"
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-slate-200 dark:text-white/10"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#d4af6a"
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4 text-slate-800 dark:text-[#ecd79e]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
