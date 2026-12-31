import React, { useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ResumeAndCertificates from './components/ResumeAndCertificates';
import ThoughtsAndContact from './components/ThoughtsAndContact';
import FloatingControls from './components/FloatingControls';
import EasterEggModal from './components/EasterEggModal';

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'resume', 'blog', 'contact'];

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('rm-theme');
    return saved ? saved === 'dark' : true;
  });
  const [activeSection, setActiveSection] = useState('home');
  const [easterOpen, setEasterOpen] = useState(false);
  const [auraMode, setAuraMode] = useState(false);

  const tapCountRef = useRef(0);
  const tapTimerRef = useRef(null);

  const handleNameClick = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      setEasterOpen(true);
      return;
    }

    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 2400);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('rm-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`relative min-h-screen transition-colors duration-300 ${
        auraMode ? 'aura-mode' : ''
      }`}
    >
      <AnimatedBackground />

      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={activeSection}
        onNameClick={handleNameClick}
      />

      <main className="relative z-10">
        <HeroSection onNameClick={handleNameClick} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ResumeAndCertificates />
        <ThoughtsAndContact />
      </main>

      <FloatingControls />

      <EasterEggModal
        open={easterOpen}
        onClose={() => setEasterOpen(false)}
        auraMode={auraMode}
        onToggleAura={() => setAuraMode((prev) => !prev)}
      />
    </div>
  );
}
