import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, ExternalLink, X, Sparkles, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import PremiumCard from './PremiumCard';

const CATEGORIES = ['All', 'Machine Learning', 'Data & Python', 'Embedded & IoT'];

function ProjectMockup({ type }) {
  const palettes = {
    loan: 'from-[#171920] via-[#211d15] to-[#0b0c10]',
    mental: 'from-[#131820] via-[#1c2129] to-[#0b0c10]',
    library: 'from-[#18171c] via-[#1f1c16] to-[#0b0c10]',
    smarthome: 'from-[#161920] via-[#221d14] to-[#0b0c10]',
    radar: 'from-[#0e1714] via-[#131e1b] to-[#090c0e]',
    water: 'from-[#0f1720] via-[#15202b] to-[#090c10]',
  };

  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
        palettes[type] || palettes.loan
      } p-3.5`}
    >
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-[#d4af6a]/70" />
        <div className="ml-2 h-2 w-24 rounded-full bg-white/10" />
      </div>

      {type === 'loan' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Prediction</div>
              <div className="font-display text-xl font-bold text-[#ecd79e]">Approved • 91%</div>
            </div>
            <div className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              Logistic Reg.
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[74, 88, 66].map((w, i) => (
              <div key={i} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <div className="mb-1.5 h-1.5 w-10 rounded bg-white/20" />
                <div className="h-1.5 w-full overflow-hidden rounded bg-white/10">
                  <div className="h-full bg-gradient-to-r from-[#b89046] to-[#ecd79e]" style={{ width: `${w}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
            <div className="h-full w-[91%] rounded bg-gradient-to-r from-emerald-500 to-[#d4af6a]" />
          </div>
        </div>
      )}

      {type === 'mental' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-28 rounded bg-[#ecd79e]/80" />
            <div className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[9px] text-slate-300">
              FastAPI
            </div>
          </div>
          <div className="flex h-16 items-end justify-between gap-2 px-1">
            {[42, 65, 58, 82, 71, 63, 88].map((val, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#9a7228] via-[#d4af6a] to-[#f7ecd0]"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between gap-2">
            <div className="h-5 flex-1 rounded bg-white/[0.06] border border-white/10" />
            <div className="h-5 flex-1 rounded bg-[#d4af6a]/15 border border-[#d4af6a]/30" />
          </div>
        </div>
      )}

      {type === 'library' && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
            <div className="h-2 w-2 rounded-full bg-[#d4af6a]" />
            <div className="h-1.5 w-28 rounded bg-white/25" />
          </div>
          {[
            ['Available', 85],
            ['Issued', 46],
            ['Cataloged', 94],
          ].map(([label, pct]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
            >
              <span className="font-mono text-[9px] text-slate-300">{label}</span>
              <div className="h-1.5 flex-1 rounded bg-white/10 overflow-hidden">
                <div className="h-full rounded bg-gradient-to-r from-[#b89046] to-[#ecd79e]" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {type === 'smarthome' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[9px] uppercase tracking-wider text-slate-400">AI Home Hub</div>
              <div className="font-display text-base font-bold text-[#ecd79e]">4 Devices Active</div>
            </div>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
              Auto Mode
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['Lighting', 'ON', true],
              ['Climate', '24°C', true],
              ['Security', 'Armed', true],
              ['Power Save', 'AI', false],
            ].map(([name, status, active]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2"
              >
                <span className="text-[10px] text-slate-300">{name}</span>
                <span
                  className={`font-mono text-[9px] font-semibold ${
                    active ? 'text-[#ecd79e]' : 'text-emerald-300'
                  }`}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'radar' && (
        <div className="flex h-28 items-center justify-center">
          <svg viewBox="0 0 220 115" className="h-full w-full max-w-[230px]" fill="none">
            <path d="M20 105 A90 90 0 0 1 200 105" stroke="rgba(212,175,106,0.28)" strokeWidth="1.2" />
            <path d="M50 105 A60 60 0 0 1 170 105" stroke="rgba(212,175,106,0.25)" strokeWidth="1.2" />
            <path d="M80 105 A30 30 0 0 1 140 105" stroke="rgba(212,175,106,0.22)" strokeWidth="1.2" />
            <line x1="20" y1="105" x2="200" y2="105" stroke="rgba(212,175,106,0.35)" strokeWidth="1.2" />
            <line x1="110" y1="105" x2="110" y2="15" stroke="rgba(212,175,106,0.18)" strokeDasharray="3 3" />
            <line x1="110" y1="105" x2="162" y2="32" stroke="rgba(212,175,106,0.18)" strokeDasharray="3 3" />
            <line x1="110" y1="105" x2="58" y2="32" stroke="rgba(212,175,106,0.18)" strokeDasharray="3 3" />
            <path d="M110 105 L168 38 A90 90 0 0 0 128 17 Z" fill="url(#radarBeam)" />
            <circle cx="152" cy="54" r="4" fill="#34d399" />
            <circle cx="152" cy="54" r="8" stroke="#34d399" strokeOpacity="0.45" />
            <circle cx="110" cy="105" r="3.5" fill="#ecd79e" />
            <defs>
              <linearGradient id="radarBeam" x1="110" y1="105" x2="160" y2="25">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.32" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {type === 'water' && (
        <div className="grid h-28 grid-cols-12 items-center gap-3">
          <div className="col-span-5 flex h-full flex-col items-center justify-end rounded-xl border border-white/10 bg-white/[0.04] p-2">
            <div className="relative h-20 w-full overflow-hidden rounded-lg border border-sky-400/30 bg-slate-950/60">
              <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-sky-600/80 via-sky-400/70 to-cyan-300/60" />
              <div className="absolute inset-x-0 top-1.5 text-center font-mono text-[9px] font-bold text-white">
                68%
              </div>
            </div>
            <span className="mt-1 font-mono text-[8px] uppercase tracking-wider text-slate-400">
              Tank Level
            </span>
          </div>
          <div className="col-span-7 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-sky-300">STM32 Node</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[8px] text-emerald-300">
                Online
              </span>
            </div>
            {[
              ['Flow Rate', 'Normal'],
              ['Pump Control', 'Auto'],
              ['IoT Sync', 'Live'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px]"
              >
                <span className="text-slate-400">{k}</span>
                <span className="font-mono font-semibold text-[#ecd79e]">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07]" />
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
                Selected Work
              </p>
              <h2 className="mt-2 inline-flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
                <Layers className="h-7 w-7 text-[#b89046] dark:text-[#d4af6a]" />
                Featured <span className="gradient-text-gold">Projects</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'btn-gold'
                        : 'border border-slate-300 bg-white/70 text-slate-600 hover:border-[#b89046] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-[#d4af6a]/50 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Project Cards with 3D Tilt & Spotlight */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <PremiumCard
                  onClick={() => setSelected(project)}
                  maxTilt={6}
                  className="group flex h-full cursor-pointer flex-col rounded-2xl p-4"
                >
                  <div className="flex h-full flex-col">
                    <div className="transition-transform duration-500 group-hover:scale-[1.015]">
                      {project.image ? (
                        <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#f4f7f5]">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <ProjectMockup type={project.mockupType} />
                      )}
                    </div>

                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-[#9a7228] dark:text-white dark:group-hover:text-[#ecd79e]">
                          {project.title}
                        </h3>
                        <span className="shrink-0 rounded-full border border-[#d4af6a]/30 bg-[#d4af6a]/10 px-2 py-0.5 text-[10px] font-medium text-[#9a7228] dark:text-[#e0be70]">
                          {project.category}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        className="mt-auto flex items-center justify-end gap-2 pt-5 border-t border-slate-200/70 dark:border-white/[0.06]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.codeUrl ? (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-[#d4af6a] dark:border-white/15 dark:text-slate-200"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            Code
                          </a>
                        ) : (
                          <button
                            onClick={() => setSelected(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-[#d4af6a] dark:border-white/15 dark:text-slate-200"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            Details
                          </button>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                            rel={project.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                            className="btn-gold inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live
                          </a>
                        ) : (
                          <button
                            onClick={() => setSelected(project)}
                            className="btn-gold inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            Preview
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-lg rounded-3xl p-6 shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:border-[#d4af6a] dark:border-white/15 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <span className="inline-block rounded-full bg-[#d4af6a]/15 px-3 py-1 text-[11px] font-medium text-[#9a7228] dark:text-[#e0be70]">
                  {selected.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selected.title}
                </h3>
              </div>

              <div className="mt-4">
                {selected.image ? (
                  <div className="relative h-56 w-full overflow-hidden rounded-xl border border-white/10 bg-[#f4f7f5]">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <ProjectMockup type={selected.mockupType} />
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selected.details}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#d4af6a]/25 bg-[#d4af6a]/10 px-2.5 py-1 text-xs font-medium text-[#9a7228] dark:text-[#ecd79e]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-slate-300 px-5 py-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200"
                >
                  Close
                </button>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    onClick={() => setSelected(null)}
                    className="btn-gold rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    Open Preview
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
