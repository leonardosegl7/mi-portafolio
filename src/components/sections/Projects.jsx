import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal } from '../ui/Reveal';
import { ProjectsCarousel } from '../projects/ProjectsCarousel';
import { useTranslation } from '../../i18n/LanguageProvider';
import { NAVBAR_HEIGHT } from '../../data/profile';

export function Projects() {
  const { t } = useTranslation();
  return (
    <section id="proyectos" className="section-tone tone-ivory px-4 py-12 lg:py-16" style={{ scrollMarginTop: `${NAVBAR_HEIGHT}px` }}>
      <div className="container mx-auto">
        <SectionTitle>{t('projects.title')}</SectionTitle>
        <Reveal>
          <ProjectsCarousel />
        </Reveal>
      </div>
    </section>
  );
}
