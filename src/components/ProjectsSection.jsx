import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, ExternalLink, Rocket, X, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Web', 'AI / ML', 'Python', 'UI / UX'];

function ProjectMockup({ type }) {
  const palettes = {
    portfolio: 'from-slate-900 via-violet-950/80 to-indigo-950',
    analytics: 'from-slate-900 via-cyan-950/80 to-slate-950',
    dashboard: 'from-slate-900 via-indigo-950/85 to-purple-950',
    finance: 'from-slate-900 via-emerald-950/75 to-slate-950',
    weather: 'from-slate-900 via-sky-950/80 to-indigo-950',
    resume: 'from-slate-900 via-fuchsia-950/75 to-slate-950',
  };

  return (
    <div
      className={`relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
        palettes[type] || palettes.portfolio
      } p-3.5`}
    >
      {/* Mini browser dots */}
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-400/75" />
        <span className="h-2 w-2 rounded-full bg-amber-400/75" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
        <div className="ml-2 h-2 w-24 rounded-full bg-white/10" />
      </div>

      {type === 'portfolio' && (
        <div className="grid h-28 grid-cols-12 items-center gap-2">
          <div className="col-span-7 space-y-2">
            <div className="h-2 w-12 rounded bg-white/25" />
            <div className="h-3.5 w-32 rounded bg-gradient-to-r from-cyan-400 to-violet-400" />
            <div className="h-1.5 w-28 rounded bg-white/15" />
            <div className="flex gap-1.5 pt-1">
              <div className="h-4 w-10 rounded-full border border-white/15 bg-white/5" />
              <div className="h-4 w-12 rounded-full border border-white/15 bg-white/5" />
            </div>
          </div>
          <div className="col-span-5 flex justify-end">
            <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-violet-500/40 to-cyan-400/40 p-1 shadow-[0_0_24px_rgba(139,92,246,0.35)]">
              <div className="h-full w-full rounded-full bg-slate-900/80 border border-white/15" />
            </div>
          </div>
        </div>
      )}

      {type === 'analytics' && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-cyan-400/20 border border-cyan-400/30" />
            <div className="space-y-1 flex-1">
              <div className="h-2 w-24 rounded bg-cyan-300/70" />
              <div className="h-1.5 w-36 rounded bg-white/15" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[62, 85, 48].map((h, i) => (
              <div key={i} className="rounded-lg bg-white/[0.04] p-2 border border-white/5">
                <div className="h-1.5 w-8 rounded bg-white/20 mb-2" />
                <div className="h-10 flex items-end">
                  <div
                    className="w-full rounded bg-gradient-to-t from-cyan-500 to-violet-400"
                    style={{ height: `${h}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'dashboard' && (
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              className="space-y-1.5 rounded-lg border border-white/10 bg-white/[0.04] p-2"
            >
              <div className="h-1.5 w-10 rounded bg-indigo-300/70" />
              <div className="h-6 rounded bg-white/10" />
              <div className="h-6 rounded bg-white/[0.07]" />
              {col < 2 && <div className="h-4 rounded bg-violet-500/25" />}
            </div>
          ))}
        </div>
      )}

      {type === 'finance' && (
        <div className="space-y-2.5">
          <div className="flex items-end justify-between gap-1.5 h-16 px-1">
            {[35, 58, 42, 78, 66, 92, 70, 84].map((val, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/80 to-cyan-300/90"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between gap-2">
            <div className="h-6 flex-1 rounded-lg bg-white/[0.06] border border-white/10" />
            <div className="h-6 flex-1 rounded-lg bg-emerald-500/15 border border-emerald-400/20" />
          </div>
        </div>
      )}

      {type === 'weather' && (
        <div className="flex h-28 items-center justify-between px-2">
          <div className="space-y-2">
            <div className="font-display text-3xl font-bold text-white/90">27°</div>
            <div className="h-2 w-20 rounded bg-sky-300/60" />
            <div className="flex gap-1.5">
              <div className="h-5 w-10 rounded bg-white/10" />
              <div className="h-5 w-10 rounded bg-white/10" />
            </div>
          </div>
          <div className="relative h-20 w-20">
            <div className="absolute right-1 top-1 h-11 w-11 rounded-full bg-amber-300/80 shadow-[0_0_25px_rgba(252,211,77,0.5)]" />
            <div className="absolute bottom-2 left-0 h-9 w-16 rounded-full bg-gradient-to-r from-sky-100/90 to-slate-300/90 shadow-lg" />
          </div>
        </div>
      )}

      {type === 'resume' && (
        <div className="mx-auto flex h-28 max-w-[88%] gap-2 rounded-lg border border-white/15 bg-white/[0.06] p-2.5">
          <div className="w-1/3 space-y-1.5 border-r border-white/10 pr-2">
            <div className="mx-auto h-7 w-7 rounded-full bg-fuchsia-400/40" />
            <div className="h-1.5 w-full rounded bg-white/25" />
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
            <div className="h-1.5 w-full rounded bg-white/15" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="h-2.5 w-24 rounded bg-gradient-to-r from-fuchsia-400 to-violet-400" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-5/6 rounded bg-white/15" />
            <div className="mt-2 h-1.5 w-16 rounded bg-violet-300/50" />
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
          </div>
        </div>
      )}

      {/* Subtle glass sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]" />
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
        {/* Heading matching video reel 00:22 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="inline-flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/20 to-violet-500/20 text-rose-500 dark:text-cyan-300">
                  <Rocket className="h-5 w-5" />
                </span>
                My <span className="gradient-text">Projects</span>
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
                A collection of featured concepts & builds — blending smooth interaction with clean engineering.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'gradient-bg-purple text-white shadow-[0_6px_20px_-6px_rgba(124,58,237,0.7)]'
                        : 'border border-slate-200 bg-white/70 text-slate-600 hover:border-violet-400/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => setSelected(project)}
                className="glass-card glass-card-hover group flex cursor-pointer flex-col rounded-2xl p-4"
              >
                <div className="transition-transform duration-500 group-hover:scale-[1.015]">
                  <ProjectMockup type={project.mockupType} />
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-violet-300 dark:group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-300">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech Chips */}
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

                  {/* Card Footer Buttons (Code / Live) */}
                  <div
                    className="mt-5 flex items-center justify-end gap-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.06]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.codeUrl ? (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-violet-400 dark:border-white/15 dark:text-slate-200 dark:hover:border-cyan-400/60"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        Code
                      </a>
                    ) : (
                      <button
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-[11px] font-medium text-slate-700 transition hover:border-violet-400 dark:border-white/15 dark:text-slate-200 dark:hover:border-cyan-400/60"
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
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/90 px-3 py-1.5 text-[11px] font-semibold text-slate-950 transition hover:bg-cyan-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </a>
                    ) : (
                      <button
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/90 px-3 py-1.5 text-[11px] font-semibold text-slate-950 transition hover:bg-cyan-400"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Preview
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-[11px] text-slate-500 dark:text-slate-500">
          Sample showcase projects included — swap titles, descriptions, and GitHub/Live URLs anytime in{' '}
          <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-violet-500 dark:text-cyan-400">
            src/data/portfolioData.js
          </code>
          .
        </p>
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
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:border-violet-400 dark:border-white/15 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <span className="inline-block rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-medium text-violet-600 dark:text-cyan-300">
                  {selected.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selected.title}
                </h3>
              </div>

              <div className="mt-4">
                <ProjectMockup type={selected.mockupType} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selected.details}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-600 dark:text-violet-300"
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
                    className="gradient-bg-purple rounded-full px-5 py-2 text-xs font-semibold text-white"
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
