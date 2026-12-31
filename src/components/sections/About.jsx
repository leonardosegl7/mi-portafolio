import React from 'react';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { Chip } from '../ui/Chip';
import { PhotoCarousel } from '../PhotoCarousel';
import { useTranslation } from '../../i18n/LanguageProvider';
import { getAge, NAVBAR_HEIGHT } from '../../data/profile';

export function About() {
  const { t } = useTranslation();

  return (
    <section id="sobre-mi" className="section-tone tone-cream px-4 py-12 lg:py-16" style={{ scrollMarginTop: `${NAVBAR_HEIGHT}px` }}>
      <div className="container mx-auto max-w-6xl">
        <SectionTitle>{t('about.title')}</SectionTitle>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <PhotoCarousel />
          </Reveal>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal as="p" className="mb-6 text-base leading-relaxed text-ink/80" delay={0.1}>
              {t('about.description').replace('{age}', getAge())}
            </Reveal>
            <Reveal as="h3" className="mb-3 text-lg font-semibold text-accent" delay={0.15}>
              {t('about.skills')}
            </Reveal>
            <Stagger as="ul" className="flex flex-wrap gap-2" stagger={0.05}>
              {t('about.skillsList').map((skill) => (
                <StaggerItem as="li" key={skill}>
                  <Chip className="cursor-default py-1.5 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10">{skill}</Chip>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
