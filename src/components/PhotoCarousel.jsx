import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Tooltip } from './ui/Tooltip';
import { useTranslation } from '../i18n/LanguageProvider';
import { CAROUSEL_PHOTOS } from '../data/profile';
import { cn } from '../lib/cn';

const AUTOPLAY_MS = 5000;

// Carrusel de fotos personales con transición de deslizamiento + desvanecido
export function PhotoCarousel() {
  const { t } = useTranslation();
  const [[current, direction], setState] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const total = CAROUSEL_PHOTOS.length;

  const go = (step) => setState(([prev]) => [(prev + step + total) % total, step]);
  const goTo = (index) => setState(([prev]) => [index, index >= prev ? 1 : -1]);

  useEffect(() => {
    if (isPaused) return undefined;
    const interval = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, isPaused]); // reinicia el temporizador al navegar manualmente

  const arrowClass =
    'absolute top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/50 p-2 text-white opacity-80 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-teal-500 hover:opacity-100 active:scale-95';

  return (
    <div
      className="relative mx-auto w-full max-w-sm sm:max-w-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="group relative h-64 w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30 sm:h-80"
        style={{ backgroundImage: 'url("carousel-background.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={CAROUSEL_PHOTOS[current]}
            src={CAROUSEL_PHOTOS[current]}
            alt={`${t('carousel.photo')} ${current + 1} / ${total}`}
            custom={direction}
            variants={{
              enter: (dir) => ({ x: dir > 0 ? '60%' : '-60%', opacity: 0, scale: 0.95 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (dir) => ({ x: dir > 0 ? '-60%' : '60%', opacity: 0, scale: 0.95 })
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-contain"
            draggable="false"
          />
        </AnimatePresence>

        <Tooltip content={t('carousel.previous')}>
          <button type="button" onClick={() => go(-1)} aria-label={t('carousel.previous')} className={cn(arrowClass, 'left-2')}>
            <ChevronLeft className="h-5 w-5" />
          </button>
        </Tooltip>
        <Tooltip content={t('carousel.next')}>
          <button type="button" onClick={() => go(1)} aria-label={t('carousel.next')} className={cn(arrowClass, 'right-2')}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </Tooltip>
      </div>

      <div className="mt-4 flex justify-center space-x-2">
        {CAROUSEL_PHOTOS.map((photo, index) => (
          <button
            type="button"
            key={photo}
            onClick={() => goTo(index)}
            aria-label={`${t('carousel.goTo')} ${index + 1}`}
            aria-current={index === current}
            className={cn(
              'h-3 cursor-pointer rounded-full transition-all duration-300',
              index === current ? 'w-8 bg-teal-400' : 'w-3 bg-gray-500 hover:bg-gray-300'
            )}
          />
        ))}
      </div>
    </div>
  );
}
