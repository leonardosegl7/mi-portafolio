import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../ui/SectionTitle';
import { Stagger, StaggerItem } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Chip } from '../ui/Chip';
import { useTranslation } from '../../i18n/LanguageProvider';
import { TECH_CATEGORIES } from '../../data/technologies';
import { NAVBAR_HEIGHT } from '../../data/profile';
import { cn } from '../../lib/cn';

export function Technologies() {
  const { t } = useTranslation();

  return (
    <section id="tecnologias" className="px-4 py-12 lg:py-16" style={{ scrollMarginTop: `${NAVBAR_HEIGHT}px` }}>
      <div className="container mx-auto max-w-6xl">
        <SectionTitle>{t('technologies.title')}</SectionTitle>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {/* 3 tarjetas arriba y 2 más anchas abajo, sin huecos */}
          {TECH_CATEGORIES.map((category, i) => {
            const Icon = category.icon;
            const isLastOdd = i === TECH_CATEGORIES.length - 1 && TECH_CATEGORIES.length % 2 === 1;
            return (
              <StaggerItem key={category.key} className={cn(i < 3 ? 'lg:col-span-2' : 'lg:col-span-3', isLastOdd && 'sm:col-span-2')}>
                <SpotlightCard glow={category.glow} className="group h-full p-5 hover:bg-white/[0.07]">
                  <div className="mb-4 flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={cn('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-r text-white shadow-lg transition-transform duration-300 group-hover:scale-110', category.color)}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <h3 className="text-lg font-bold text-white">{t(`technologies.${category.key}`)}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {category.technologies.map((tech) => (
                      <Chip
                        as="li"
                        key={tech}
                        dotClass={cn('bg-gradient-to-r', category.color)}
                        className="rounded-lg py-1.5 text-gray-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
                      >
                        {tech}
                      </Chip>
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
