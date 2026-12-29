import React from 'react';
import { ArrowUpRight, ExternalLink, Images, Lock } from 'lucide-react';
import { Dialog, DialogTrigger } from '../ui/Dialog';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Tooltip } from '../ui/Tooltip';
import { Chip } from '../ui/Chip';
import { ProjectDialog } from './ProjectDialog';
import { useTranslation } from '../../i18n/LanguageProvider';
import { ACCENTS } from '../../data/projects';
import { scrollToSection } from '../../lib/scroll';
import { cn } from '../../lib/cn';

// Tarjeta de proyecto: la imagen y el botón "Ver detalles" abren el diálogo con la galería
export function ProjectCard({ project }) {
  const { t } = useTranslation();
  const accent = ACCENTS[project.accent];
  const title = t(`projects.${project.key}.title`);
  const glow = project.accent === 'teal' ? 'rgba(45, 212, 191, 0.14)' : 'rgba(96, 165, 250, 0.14)';

  return (
    <Dialog>
      <SpotlightCard
        glow={glow}
        className={cn('flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30', accent.border)}
      >
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`${t('projects.viewDetails')}: ${title}`}
            className="group relative h-48 cursor-pointer overflow-hidden bg-gradient-to-br from-teal-500/10 to-blue-500/10 sm:h-56"
          >
            <img
              src={project.image}
              alt={title}
              loading="lazy"
              draggable="false"
              className={cn(
                'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
                project.screenshot && 'object-left-top'
              )}
            />
            <span className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                <Images className="mr-2 h-4 w-4" />
                {t('projects.viewDetails')}
              </span>
            </span>
          </button>
        </DialogTrigger>

        <div className="flex flex-1 flex-col p-4 lg:p-6">
          <h3 className="mb-3 text-lg font-semibold lg:text-xl">{title}</h3>
          <p className="mb-4 text-sm leading-relaxed text-gray-400 lg:text-base">{t(`projects.${project.key}.description`)}</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Chip key={tag} variant={project.accent} className="text-xs lg:text-sm">{tag}</Chip>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className={cn('group flex cursor-pointer items-center text-sm transition-colors lg:text-base', accent.link)}>
                <ExternalLink className="mr-2 h-4 w-4" />
                {t(`projects.${project.key}.link`)}
              </a>
            )}
            {project.scrollTop && (
              <button type="button" onClick={() => scrollToSection('inicio')} className={cn('flex cursor-pointer items-center text-sm transition-colors lg:text-base', accent.link)}>
                <ExternalLink className="mr-2 h-4 w-4" />
                {t(`projects.${project.key}.link`)}
              </button>
            )}
            {project.private && (
              <Tooltip content={t('projects.privateTooltip')}>
                <span tabIndex={0} className="flex cursor-help items-center text-sm text-gray-500 transition-colors hover:text-gray-300 lg:text-base">
                  <Lock className="mr-2 h-4 w-4" />
                  {t('projects.private')}
                </span>
              </Tooltip>
            )}
            {project.gallery && (
              <DialogTrigger asChild>
                <button type="button" className={cn('group ml-auto flex cursor-pointer items-center text-sm font-medium transition-colors', accent.link)}>
                  {t('projects.viewDetails')}
                  <ArrowUpRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </DialogTrigger>
            )}
          </div>
        </div>
      </SpotlightCard>
      <ProjectDialog project={project} />
    </Dialog>
  );
}
