import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting architectural grid */}
      <div className="animated-grid absolute inset-0 opacity-100" />

      {/* Subtle warm champagne-gold ambient beam */}
      <motion.div
        animate={{
          x: ['-8%', '8%', '-8%'],
          y: ['-4%', '6%', '-4%'],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#d4af6a]/[0.07] blur-[140px] dark:bg-[#d4af6a]/[0.09]"
      />

      {/* Cool slate counter-balance glow */}
      <motion.div
        animate={{
          x: ['6%', '-6%', '6%'],
          y: ['4%', '-5%', '4%'],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-12%] left-[-8%] h-[480px] w-[480px] rounded-full bg-slate-500/[0.06] blur-[140px] dark:bg-slate-400/[0.06]"
      />
    </div>
  );
}
