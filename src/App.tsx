
import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import BioPage from './components/BioPage';
import ProjectDetail from './components/ProjectDetail';
import AIPipelineDetail from './components/AIPipelineDetail';
import TechDesignLexiconDetail from './components/TechDesignLexiconDetail';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';

type ViewState = 'home' | 'bio' | 'project' | 'ai-pipeline' | 'lexicon';

import { motion, useScroll, useSpring } from 'motion/react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Handle navigation click
  const handleNavClick = (view: ViewState, hash?: string) => {
    if (view !== 'home') {
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // If already in home or switching to home
    setCurrentView('home');
    
    setTimeout(() => {
      let targetId = 'hero-section';
      if (hash === 'about-teaser' || hash === 'about') targetId = 'about-teaser';
      else if (hash === 'projects') targetId = 'projects-teaser';
      else if (hash === 'contact' || hash === 'signal') targetId = 'contact-slide';

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#f4efe7] text-primary selection:bg-primary selection:text-[#f4efe7] animate-in fade-in duration-500 flex flex-col overflow-x-hidden">
      <CustomCursor />
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-[var(--riso-blue)] z-[100] origin-left border-b-2 border-primary"
        style={{ scaleX }}
      />

      <Navbar onNavigate={handleNavClick} currentView={currentView} />

      <main className="flex-grow flex flex-col">
        {currentView === 'home' && (
          <div className="flex flex-col w-full">
            <div id="hero-section" className="w-full h-screen">
              <Hero />
            </div>
            <div id="about-teaser" className="w-full min-h-screen">
              <About />
            </div>
            <div id="projects-teaser" className="w-full min-h-screen">
              <Projects onOpenProject={(view) => handleNavClick(view)} />
            </div>
            <div id="contact-slide" className="w-full min-h-screen">
              <Contact />
            </div>
          </div>
        )}
        
        {currentView === 'bio' && <BioPage />}
        {currentView === 'project' && (
          <ProjectDetail onBack={() => handleNavClick('home', 'projects')} />
        )}
        {currentView === 'ai-pipeline' && (
          <AIPipelineDetail onBack={() => handleNavClick('home', 'projects')} />
        )}
        {currentView === 'lexicon' && (
          <TechDesignLexiconDetail onBack={() => handleNavClick('home', 'projects')} />
        )}
      </main>
    </div>
  );
};

export default App;
