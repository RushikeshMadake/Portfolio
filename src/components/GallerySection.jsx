import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ArrowRight, ArrowLeft, X, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_TABS, PROFILE } from '../data/portfolioData';

export default function GallerySection() {
  const [openCollection, setOpenCollection] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');
  const [lightboxItem, setLightboxItem] = useState(null);

  const tabItems = GALLERY_ITEMS.filter((i) => i.tab === activeTab);

  return (
    <section id="gallery" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading matching video reel 00:24 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            My <span className="gradient-text-violet">Gallery</span>
          </h2>
        </motion.div>

        {/* Full-Width Dramatic Banner Card (matches reel 00:26 & 00:58) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          onClick={() => setOpenCollection(true)}
          className="group relative h-[360px] sm:h-[440px] w-full cursor-pointer overflow-hidden rounded-3xl border border-slate-200 shadow-2xl dark:border-white/10"
        >
          <img
            src={PROFILE.aboutPortrait}
            alt="Gallery Cover"
            className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
          />
          {/* Atmospheric dark scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/90 via-[#050508]/65 to-[#050508]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/80 via-transparent to-transparent" />

          {/* Centered Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex items-center gap-3 text-white">
              <Camera className="h-7 w-7 sm:h-9 sm:w-9 text-cyan-300" />
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                A Journey Captured in Frames
              </h3>
            </div>
            <p className="max-w-lg text-xs text-slate-300 sm:text-sm">
              Portraits, projects, milestones, and creative visual moments — curated in one interactive space.
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenCollection(true);
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 shadow-xl transition duration-300 hover:scale-105 hover:bg-cyan-50"
            >
              View My Gallery
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-Screen My Collections Overlay (matches video reel 01:00–01:10) */}
      <AnimatePresence>
        {openCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] overflow-y-auto bg-[#07070c]/98 backdrop-blur-xl"
          >
            {/* Sticky Collection Bar */}
            <div className="sticky top-0 z-20 border-b border-white/10 bg-[#07070c]/90 backdrop-blur-lg">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  My <span className="gradient-text-violet">Collections</span>
                </h3>

                <div className="flex flex-wrap items-center gap-2">
                  {GALLERY_TABS.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'gradient-bg-purple text-white shadow-[0_6px_18px_-6px_rgba(168,85,247,0.7)]'
                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-400/50 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setOpenCollection(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Portfolio
                </button>
              </div>
            </div>

            {/* Masonry Grid Content */}
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {tabItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => item.image && setLightboxItem(item)}
                    className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${
                      item.image ? 'cursor-pointer' : ''
                    }`}
                  >
                    {item.image ? (
                      <div
                        className={`aspect-[4/5] w-full overflow-hidden ${
                          item.bgDark ? 'bg-[#050508] flex items-end justify-center' : ''
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                            item.bgDark ? 'object-contain' : 'object-cover object-top'
                          }`}
                        />
                      </div>
                    ) : (
                      <div
                        className={`flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br ${item.gradient} p-6 text-center`}
                      >
                        <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white">
                          <ImageIcon className="h-5 w-5" />
                        </span>
                        <span className="mb-2 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                          {item.tag}
                        </span>
                        <p className="font-display text-lg font-bold text-white">{item.title}</p>
                        <p className="mt-1 text-xs text-slate-300">{item.subtitle}</p>
                      </div>
                    )}

                    {item.image && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                        <p className="font-display text-sm font-bold text-white">{item.title}</p>
                        <p className="text-xs text-slate-300">{item.subtitle}</p>
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
