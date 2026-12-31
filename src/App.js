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

// Evita el menú contextual (guardar, copiar, abrir) y el arrastre sobre las imágenes.
// Es un disuasivo: no impide capturas de pantalla ni el uso de las herramientas del navegador.
const blockOnImages = (event) => {
  const { target } = event;
  // El botón cubre las tarjetas de proyecto, donde una capa queda encima de la imagen
  if (target.closest?.('img') || target.closest?.('button')?.querySelector('img')) event.preventDefault();
};

function Portfolio() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-paper text-ink" onContextMenu={blockOnImages} onDragStart={blockOnImages}>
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
          <Toaster theme="light" position="bottom-center" richColors closeButton />
        </TooltipProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
