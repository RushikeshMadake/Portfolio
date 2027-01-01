import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FLOATING_SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';
import PremiumCard from './PremiumCard';

function TechGlyph({ id, color }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
          <path d="M12 2c-3 0-4 1.3-4 3.2V8h4v1H6.5C4.5 9 3 10.6 3 12.8c0 2.1 1.2 3.7 3 3.7h2v-2.2c0-1.6 1.3-3 3-3h4c1.2 0 2.2-1 2.2-2.2V5.2C17.2 3.3 15.2 2 12 2Z" fill="#3776AB"/>
          <path d="M12 22c3 0 4-1.3 4-3.2V16h-4v-1h5.5c2 0 3.5-1.6 3.5-3.8 0-2.1-1.2-3.7-3-3.7h-2v2.2c0 1.6-1.3 3-3 3H9c-1.2 0-2.2 1-2.2 2.2v3.9C6.8 20.7 8.8 22 12 22Z" fill="#FFD43B"/>
          <circle cx="9.8" cy="5.4" r="0.9" fill="#fff"/>
          <circle cx="14.2" cy="18.6" r="0.9" fill="#fff"/>
        </svg>
      );
    case 'pandas':
      return <span className="font-display text-[11px] font-extrabold text-[#150458] dark:text-slate-100">pd</span>;
    case 'numpy':
      return <span className="font-display text-[11px] font-extrabold text-[#38bdf8]">np</span>;
    case 'sql':
      return <span className="font-mono text-[11px] font-bold text-[#60a5fa]">SQL</span>;
    case 'postgres':
      return <span className="font-mono text-[10px] font-bold text-[#60a5fa]">PG</span>;
    case 'powerbi':
      return (
        <div className="flex h-6 items-end gap-[2.5px]">
          <span className="h-2.5 w-1.5 rounded-sm bg-[#d97706]" />
          <span className="h-4 w-1.5 rounded-sm bg-[#f59e0b]" />
          <span className="h-6 w-1.5 rounded-sm bg-[#facc15]" />
        </div>
      );
    case 'sklearn':
      return <span className="font-display text-[10px] font-black text-[#fb923c]">sklearn</span>;
    case 'fastapi':
      return <span className="font-mono text-[10px] font-bold text-[#2dd4bf]">Fast</span>;
    case 'streamlit':
      return <span className="font-display text-[11px] font-extrabold text-[#fb7185]">ST</span>;
    case 'matplotlib':
      return <span className="font-mono text-[10px] font-bold text-[#b89046] dark:text-[#ecd79e]">mpl</span>;
    case 'excel':
      return <span className="font-display text-xs font-extrabold text-[#22c55e]">XLS</span>;
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#F05032">
          <path d="M21.6 10.9 13.1 2.4a1.5 1.5 0 0 0-2.1 0L9.1 4.3l2.4 2.4a1.8 1.8 0 0 1 2.3 2.3l2.3 2.3a1.8 1.8 0 1 1-1.1 1.1l-2.2-2.2v5.7a1.8 1.8 0 1 1-1.5 0V10a1.8 1.8 0 0 1-1-2.4L8 5.2 2.4 10.9a1.5 1.5 0 0 0 0 2.1l8.5 8.5a1.5 1.5 0 0 0 2.1 0l8.6-8.5a1.5 1.5 0 0 0 0-2.1Z"/>
        </svg>
      );
    case 'cpp':
      return <span className="font-display text-xs font-black text-[#38bdf8]">C/C++</span>;
    case 'statistics':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#e0be70" strokeWidth="1.9" strokeLinecap="round">
          <path d="M4 20V14" />
          <path d="M9.5 20V9" />
          <path d="M15 20V12" />
          <path d="M20 20V5" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'ml':
      return <span className="font-display text-xs font-black text-[#f59e0b]">ML</span>;
    case 'dl':
      return <span className="font-display text-xs font-black text-[#38bdf8]">DL</span>;
    case 'genai':
      return (
        <span className="bg-gradient-to-r from-[#34d399] to-[#ecd79e] bg-clip-text font-display text-[11px] font-black text-transparent">
          GenAI
        </span>
      );
    case 'html':
      return (
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E34F26]/15 font-display text-[11px] font-black text-[#E34F26]">
          H5
        </div>
      );
    case 'css':
      return (
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1572B6]/15 font-display text-[11px] font-black text-[#38bdf8]">
          C3
        </div>
      );
    case 'js':
      return (
        <div className="flex h-7 w-7 items-end justify-end rounded bg-[#F7DF1E] p-0.5 text-[11px] font-extrabold leading-none text-slate-950">
          JS
        </div>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#06B6D4">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="#61DAFB" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    default:
      return (
        <span className="font-mono text-xs font-bold" style={{ color }}>
          {id}
        </span>
      );
  }
}

export default function SkillsSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
            Technical Stack
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            My <span className="gradient-text-gold">Skills</span>
          </h2>
        </motion.div>

        {/* Interactive Floating Tech Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-card relative mb-10 hidden h-[390px] w-full overflow-hidden rounded-3xl md:block"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,106,0.09),transparent_68%)]" />
          <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-wider text-slate-400/75">
            Interactive Tech Cloud • Drag or hover
          </div>

          {FLOATING_SKILLS.map((skill) => (
            <div
              key={skill.id}
              style={{
                left: `${skill.x}%`,
                top: `${skill.y}%`,
                width: `${skill.size}px`,
                height: `${skill.size}px`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 hover:z-30"
            >
              <motion.div
                drag
                dragMomentum={false}
                dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }}
                whileHover={{ scale: 1.18 }}
                whileDrag={{ scale: 1.22 }}
                onHoverStart={() => setHovered(skill.id)}
                onHoverEnd={() => setHovered(null)}
                className="relative h-full w-full cursor-grab active:cursor-grabbing"
              >
                <div
                  style={{
                    '--dur': `${skill.dur}s`,
                    '--delay': `${skill.delay}s`,
                  }}
                  className="float-node flex h-full w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white/95 shadow-lg transition hover:border-[#d4af6a]/60 dark:border-white/10 dark:bg-[#101218]/92"
                >
                  <TechGlyph id={skill.id} color={skill.color} />
                </div>

                <div
                  className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-semibold text-white transition dark:bg-[#ecd79e] dark:text-[#0b0d12] ${
                    hovered === skill.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
                  }`}
                >
                  {skill.name}
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* Mobile Compact Badge Wrap */}
        <div className="mb-8 flex flex-wrap justify-center gap-3 md:hidden">
          {FLOATING_SKILLS.map((skill) => (
            <div key={skill.id} className="glass-card flex items-center gap-2 rounded-xl px-3 py-2">
              <div className="scale-75">
                <TechGlyph id={skill.id} color={skill.color} />
              </div>
              <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Categorized Progress Cards with 3D Tilt & Spotlight */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, cIdx) => {
            const isSoft = category.title === 'Soft Skills';
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: cIdx * 0.05 }}
                className={isSoft ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <PremiumCard maxTilt={isSoft ? 2.5 : 5} className="h-full rounded-2xl p-6">
                  <h3 className="mb-5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>

                  <div
                    className={
                      isSoft
                        ? 'grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-5'
                        : 'space-y-4'
                    }
                  >
                    {category.items.map((item) => (
                      <div key={item.name}>
                        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            {item.name}
                          </span>
                          <span className="font-mono text-[11px] text-[#9a7228] dark:text-[#e0be70]">
                            {item.level}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.07]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-[#9a7228] via-[#d4af6a] to-[#f3dfad]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
