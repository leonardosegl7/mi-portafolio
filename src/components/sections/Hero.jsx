import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageProvider';
import { NAVBAR_HEIGHT } from '../../data/profile';
import { scrollToSection } from '../../lib/scroll';

const EASE = [0.22, 1, 0.36, 1];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// Retrato en marco circular: el cuerpo se recorta con la curva y la cabeza sobresale.
// Se inclina un poco en 3D siguiendo al cursor.
function ProfilePhoto({ alt }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="relative"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-[270px] w-[230px] sm:h-[320px] sm:w-[272px] lg:h-[410px] lg:w-[350px]"
      >
        {/* Brillo suave detrás del círculo */}
        <div aria-hidden="true" className="hero-glow absolute inset-x-0 bottom-0 aspect-square rounded-full bg-gradient-to-br from-teal-400/30 to-blue-500/30 blur-3xl" />
        {/* Anillo punteado que gira lento */}
        <div aria-hidden="true" className="portrait-orbit absolute -inset-x-3 -bottom-3 aspect-square rounded-full border border-dashed border-teal-300/25" />
        {/* Círculo con borde degradado */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-gradient-to-br from-teal-400 to-blue-500 p-[2px] shadow-2xl shadow-teal-900/40">
          <div className="h-full w-full rounded-full bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900" />
        </div>
        {/* Foto: abajo se recorta con la misma curva; arriba queda libre */}
        <div className="absolute inset-0 overflow-hidden rounded-b-full">
          <img
            src="Sinfondoleo.png"
            alt={alt}
            draggable="false"
            className="absolute bottom-0 left-1/2 h-[104%] w-auto max-w-none -translate-x-1/2 object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            style={{ transformOrigin: 'bottom center' }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const { t } = useTranslation();

  return (
    <section id="inicio" className="relative overflow-hidden px-4 pb-12 lg:pb-16" style={{ paddingTop: `${NAVBAR_HEIGHT + 48}px` }}>
      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-blue-500/5" />
      <div aria-hidden="true" className="hero-blob absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="container relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <motion.div className="order-2 text-center lg:order-1 lg:text-left" variants={container} initial="hidden" animate="show">
            <motion.p variants={item} className="mb-2 text-lg text-gray-300 sm:text-xl">{t('hero.greeting')}</motion.p>
            <motion.h1 variants={item} className="mb-4 bg-gradient-to-r from-teal-400 via-blue-400 to-slate-400 bg-clip-text text-5xl font-bold text-transparent sm:text-6xl lg:text-7xl">
              Leonardo
            </motion.h1>
            <motion.h2 variants={item} className="mb-1 text-2xl text-teal-400 lg:text-3xl">{t('hero.role')}</motion.h2>
            <motion.p variants={item} className="mb-5 text-base text-gray-400 sm:text-lg">{t('hero.subtitle')}</motion.p>
            <motion.p variants={item} className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0">
              {t('hero.description')}
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('proyectos')}
                className="group flex cursor-pointer items-center rounded-full bg-gradient-to-r from-teal-500 to-blue-500 px-6 py-3 font-medium shadow-lg shadow-teal-500/25 transition-all duration-300 hover:scale-105 hover:shadow-teal-500/40 active:scale-95"
              >
                {t('hero.ctaProjects')}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="group flex cursor-pointer items-center rounded-full border border-white/20 px-6 py-3 font-medium transition-all duration-300 hover:border-teal-400 hover:bg-teal-400/10 hover:text-teal-300 active:scale-95"
              >
                <Mail className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
                {t('hero.ctaContact')}
              </button>
            </motion.div>
          </motion.div>

          <div className="order-1 flex justify-center lg:order-2">
            <ProfilePhoto alt={`Leonardo - ${t('hero.role')}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
