import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Lock } from 'lucide-react';
import { DialogContent, DialogDescription, DialogTitle } from '../ui/Dialog';
import { Chip } from '../ui/Chip';
import { useTranslation } from '../../i18n/LanguageProvider';
import { ACCENTS } from '../../data/projects';
import { cn } from '../../lib/cn';

// Detalle de un proyecto: galería de capturas, descripción, tecnologías y enlace
export function ProjectDialog({ project }) {
  const { t } = useTranslation();
  const images = project.gallery || [project.image];
  const [selected, setSelected] = useState(0);
  const accent = ACCENTS[project.accent];
  const title = t(`projects.${project.key}.title`);

  return (
    <DialogContent closeLabel={t('projects.close')}>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[selected]}
            src={images[selected]}
            alt={`${title} · ${t('projects.screenshot')} ${selected + 1}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn('h-full w-full', project.screenshot ? 'object-cover object-left-top' : 'object-cover')}
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto px-5 pt-4 lg:px-6">
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              onClick={() => setSelected(index)}
              aria-label={`${t('projects.screenshot')} ${index + 1}`}
              aria-current={index === selected}
              className={cn(
                'relative h-16 w-28 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200',
                index === selected ? 'border-teal-400' : 'border-transparent opacity-60 hover:opacity-100'
              )}
            >
              <img src={image} alt="" className="h-full w-full object-cover object-left-top" />
            </button>
          ))}
        </div>
      )}

      <div className="p-5 lg:p-6">
        <DialogTitle className="mb-2 pr-8 text-2xl font-bold">{title}</DialogTitle>
        <DialogDescription className="mb-5 leading-relaxed text-gray-300">
          {t(`projects.${project.key}.description`)}
        </DialogDescription>

        <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">{t('projects.technologies')}</h4>
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Chip key={tag} variant={project.accent}>{tag}</Chip>
          ))}
        </div>

        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('inline-flex cursor-pointer items-center font-medium transition-colors', accent.link)}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            {t(`projects.${project.key}.link`)}
          </a>
        )}
        {project.private && (
          <p className="flex items-start text-sm text-gray-400">
            <Lock className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0" />
            {t('projects.privateTooltip')}
          </p>
        )}
      </div>
    </DialogContent>
  );
}
