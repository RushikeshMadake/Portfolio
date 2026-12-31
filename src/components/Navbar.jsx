import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ isDark, onToggleTheme, activeSection, onNameClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-900/10 bg-[#f8f7f4]/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#08090c]/85'
          : 'bg-transparent'
      }`}
    >
      {/* Executive champagne-gold scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-[#9a7228] via-[#d4af6a] to-[#f7ecd0] shadow-[0_0_10px_rgba(212,175,106,0.55)]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand — clicking 5 times triggers Easter Egg */}
        <button
          type="button"
          onClick={() => {
            onNameClick?.();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4af6a]/40 bg-[#d4af6a]/10 font-display text-xs font-bold tracking-wider text-[#9a7228] transition-transform group-hover:scale-105 dark:text-[#e6c982]">
            {PROFILE.brandInitials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">
            {PROFILE.fullName}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#9a7228] dark:text-[#ecd79e]'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveDot"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#b89046] to-[#ecd79e]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}

          <button
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="ml-3 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#d4af6a]/60 hover:text-[#9a7228] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-[#d4af6a]/60 dark:hover:text-[#ecd79e]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-slate-200 bg-[#f8f7f4]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#08090c]/95 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#ecd79e]'
                        : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
