import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { LanguageProvider } from './i18n/LanguageProvider';
import { TooltipProvider } from './components/ui/Tooltip';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Technologies } from './components/sections/Technologies';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { SECTION_IDS } from './data/profile';

function Portfolio() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-800 to-slate-900 text-white">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Technologies />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    // reducedMotion="user": respeta "reducir movimiento" del sistema operativo
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <TooltipProvider>
          <Portfolio />
          <Toaster theme="dark" position="bottom-center" richColors closeButton />
        </TooltipProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
