import React, { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import GallerySection from './components/GallerySection';
import SkillsSection from './components/SkillsSection';
import ResumeAndCertificates from './components/ResumeAndCertificates';
import ThoughtsAndContact from './components/ThoughtsAndContact';

const SECTION_IDS = ['home', 'about', 'projects', 'gallery', 'skills', 'resume', 'blog', 'contact'];

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('rm-theme');
    return saved ? saved === 'dark' : true;
  });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('rm-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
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
    <div className="min-h-screen transition-colors duration-300">
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        activeSection={activeSection}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <GallerySection />
        <SkillsSection />
        <ResumeAndCertificates />
        <ThoughtsAndContact />
      </main>
    </div>
  );
}
