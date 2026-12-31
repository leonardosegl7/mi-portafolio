import React from 'react';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { Tooltip } from '../ui/Tooltip';
import { CopyButton } from '../ui/CopyButton';
import { useTranslation } from '../../i18n/LanguageProvider';
import { developerInfo, NAVBAR_HEIGHT } from '../../data/profile';
import { cn } from '../../lib/cn';

// Tarjeta de contacto: el enlace ocupa la tarjeta y, si hay copyValue, se agrega un botón de copiar
function ContactCard({ icon: Icon, color, glow, label, value, href, linkTooltip, copyValue }) {
  const isExternal = href?.startsWith('http');
  // Si el correo no cabe en una línea, se parte antes de la @
  const [user, domain] = value.split('@');
  const breakable = domain ? <>{user}<wbr />@{domain}</> : value;
  const body = (
    <>
      <span className={cn('flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110', color)}>
        <Icon className="h-6 w-6" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-muted">{label}</span>
        <span className="block text-[15px] [overflow-wrap:anywhere] text-ink transition-colors duration-300 group-hover:text-accent" title={value}>{breakable}</span>
      </span>
    </>
  );

  return (
    <SpotlightCard glow={glow} className="flex h-full items-center gap-2 pr-3 hover:-translate-y-0.5 hover:bg-raised transition-all duration-300">
      {href ? (
        <Tooltip content={linkTooltip}>
          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="group flex min-w-0 flex-1 cursor-pointer items-center gap-4 p-4"
          >
            {body}
          </a>
        </Tooltip>
      ) : (
        <div className="group flex min-w-0 flex-1 items-center gap-4 p-4">{body}</div>
      )}
      {copyValue && <CopyButton value={copyValue} label={label} />}
    </SpotlightCard>
  );
}

export function Contact() {
  const { t } = useTranslation();

  const cards = [
    { key: 'email', icon: Mail, color: 'bg-muted text-white', glow: 'rgb(var(--color-muted) / 0.15)', label: t('contact.email'), value: developerInfo.email, href: `mailto:${developerInfo.email}`, linkTooltip: t('contact.sendEmail'), copyValue: developerInfo.email },
    { key: 'whatsapp', icon: Phone, color: 'bg-brand text-white', glow: 'rgb(var(--color-accent) / 0.15)', label: t('contact.whatsapp'), value: developerInfo.phoneDisplay, href: developerInfo.whatsapp, linkTooltip: t('contact.openWhatsApp'), copyValue: developerInfo.phoneDisplay },
    { key: 'linkedin', icon: Linkedin, color: 'bg-muted text-white', glow: 'rgb(var(--color-muted) / 0.15)', label: t('contact.linkedin'), value: t('contact.linkedinText'), href: developerInfo.linkedin, linkTooltip: t('contact.openLinkedIn') },
    { key: 'location', icon: MapPin, color: 'bg-detail text-ink', glow: 'rgb(var(--color-detail) / 0.15)', label: t('contact.location'), value: t('contact.locationText') }
  ];

  return (
    <section id="contacto" className="section-tone tone-cream px-4 py-12 lg:py-16" style={{ scrollMarginTop: `${NAVBAR_HEIGHT}px` }}>
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <SectionTitle align="left" className="!mb-4">{t('contact.title')}</SectionTitle>
            <Reveal as="p" className="text-lg leading-relaxed text-ink/80" delay={0.1}>
              {t('contact.description')}
            </Reveal>
          </div>
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cards.map(({ key, ...card }) => (
              <StaggerItem key={key}>
                <ContactCard {...card} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
