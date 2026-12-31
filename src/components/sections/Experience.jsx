import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { Stagger, StaggerItem } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { useTranslation } from '../../i18n/LanguageProvider';
import { NAVBAR_HEIGHT } from '../../data/profile';
import { cn } from '../../lib/cn';

export function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experiencia" className="section-tone tone-ivory px-4 py-12 lg:py-16" style={{ scrollMarginTop: `${NAVBAR_HEIGHT}px` }}>
      <div className="container mx-auto max-w-6xl">
        <SectionTitle>{t('experience.title')}</SectionTitle>
        <Stagger as="ol" className="space-y-4" stagger={0.12}>
          {t('experience.items').map((job, i) => {
            const isCurrent = i === 0;
            return (
              <StaggerItem as="li" key={job.company}>
                <SpotlightCard
                  className={cn(
                    'grid gap-3 border-l-4 p-5 transition-transform duration-300 hover:translate-x-1 md:grid-cols-[240px_1fr] md:gap-8 lg:p-6',
                    isCurrent ? 'border-l-accent hover:border-l-accent' : 'border-l-ink/20 hover:border-l-accent/60'
                  )}
                >
                  <div>
                    <p className="mb-1 flex items-center gap-2 text-sm font-medium text-accent">
                      {isCurrent && (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                        </span>
                      )}
                      {job.period.replace('{current}', t('experience.current'))}
                    </p>
                    <h3 className="text-lg font-semibold text-ink lg:text-xl">{job.role}</h3>
                    <p className="text-sm text-muted">{job.company}</p>
                  </div>
                  <ul className="space-y-2 text-sm text-ink/80 lg:text-base">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex">
                        <span className="mr-3 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
