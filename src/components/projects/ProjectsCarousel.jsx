import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { Tooltip } from '../ui/Tooltip';
import { useTranslation } from '../../i18n/LanguageProvider';
import { PROJECTS } from '../../data/projects';
import { cn } from '../../lib/cn';

const AUTOPLAY_MS = 6000;
const SWIPE_THRESHOLD_PX = 50;

// Tarjetas visibles según el ancho: 1 (móvil), 2 (md), 3 (xl)
const getPerView = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return 1;
  if (window.matchMedia('(min-width: 1280px)').matches) return 3;
  if (window.matchMedia('(min-width: 768px)').matches) return 2;
  return 1;
};

// Carrusel de proyectos: flechas, puntos, swipe táctil y autoplay (se pausa con hover/foco o con un diálogo abierto)
export function ProjectsCarousel() {
  const { t } = useTranslation();
  const [perView, setPerView] = useState(getPerView);
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const maxIndex = Math.max(0, PROJECTS.length - perView);

  useEffect(() => {
    const handleResize = () => setPerView(getPerView());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Que el índice no se salga del rango al cambiar el número de tarjetas visibles
  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const next = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  useEffect(() => {
    if (isPaused || maxIndex === 0) return undefined;
    const interval = setInterval(() => {
      // No avanzar mientras hay un diálogo de proyecto abierto
      if (document.querySelector('[role="dialog"]')) return;
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex, index]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    if (deltaX <= -SWIPE_THRESHOLD_PX) next();
    if (deltaX >= SWIPE_THRESHOLD_PX) prev();
    touchStartX.current = null;
    setIsPaused(false);
  };

  const arrowClass =
    'absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-all duration-300 hover:scale-110 hover:border-teal-400 hover:bg-teal-500 active:scale-95 sm:flex';

  return (
    <div
      className="relative mx-auto max-w-7xl"
      role="region"
      aria-roledescription="carousel"
      aria-label={t('projects.title')}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="overflow-hidden sm:mx-14" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div
          className="flex py-3 transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {PROJECTS.map((project, i) => {
            const isVisible = i >= index && i < index + perView;
            return (
              <div
                key={project.key}
                className={cn('flex-shrink-0 px-3 transition-opacity duration-500', !isVisible && 'opacity-40')}
                style={{ width: `${100 / perView}%` }}
                aria-hidden={!isVisible}
                inert={!isVisible}
              >
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>
      </div>

      {maxIndex > 0 && (
        <>
          <Tooltip content={t('projects.previous')}>
            <button type="button" onClick={prev} aria-label={t('projects.previous')} className={cn(arrowClass, 'left-0')}>
              <ChevronLeft className="h-6 w-6" />
            </button>
          </Tooltip>
          <Tooltip content={t('projects.next')}>
            <button type="button" onClick={next} aria-label={t('projects.next')} className={cn(arrowClass, 'right-0')}>
              <ChevronRight className="h-6 w-6" />
            </button>
          </Tooltip>

          <div className="mt-6 flex justify-center space-x-2">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`${t('projects.goTo')} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  'h-3 cursor-pointer rounded-full transition-all duration-300',
                  i === index ? 'w-8 bg-teal-400' : 'w-3 bg-gray-500 hover:bg-gray-300'
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
