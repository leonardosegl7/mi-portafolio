import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';
import { useTranslation } from '../../i18n/LanguageProvider';

const SHOW_AFTER_PX = 600;

// Botón flotante que aparece al bajar y regresa al inicio
export function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-40"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
        >
          <Tooltip content={t('a11y.backToTop')} side="left">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label={t('a11y.backToTop')}
              className="group flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-blue-500 text-white shadow-lg shadow-teal-500/30 transition-all duration-300 hover:scale-110 hover:shadow-teal-500/50 active:scale-95"
            >
              <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </Tooltip>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
