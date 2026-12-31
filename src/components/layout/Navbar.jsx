import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Languages, Menu, X } from 'lucide-react';
import { NavDropdown } from './NavDropdown';
import { useTranslation } from '../../i18n/LanguageProvider';
import { developerInfo, languageOptions, NAVBAR_HEIGHT, SECTION_IDS } from '../../data/profile';
import { scrollToSection } from '../../lib/scroll';
import { cn } from '../../lib/cn';

const NAV_KEYS = {
  inicio: 'nav.home',
  'sobre-mi': 'nav.about',
  experiencia: 'nav.experience',
  tecnologias: 'nav.technologies',
  proyectos: 'nav.projects',
  contacto: 'nav.contact'
};

const downloadCV = (language) => {
  const link = document.createElement('a');
  link.href = developerInfo.cvUrls[language];
  link.download = language === 'es' ? 'CV-Leonardo-Serrato-ES.pdf' : 'CV-Leonardo-Serrato-EN.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export function Navbar({ activeSection }) {
  const { t, language, changeLanguage } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Barra de progreso de lectura bajo el navbar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = SECTION_IDS.map((id) => ({ id, label: t(NAV_KEYS[id]) }));
  const flag = languageOptions.find((option) => option.value === language)?.flag;
  const languageMenu = languageOptions.map((option) => ({ ...option, active: option.value === language }));
  const cvMenu = [
    { value: 'es', label: t('cv.spanish'), flag: '🇪🇸', icon: <Download className="h-4 w-4 opacity-60" /> },
    { value: 'en', label: t('cv.english'), flag: '🇺🇸', icon: <Download className="h-4 w-4 opacity-60" /> }
  ];

  const goTo = (id) => {
    scrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 z-50 w-full border-b backdrop-blur-lg transition-colors duration-300',
        scrolled ? 'border-ink/10 bg-panel/90 shadow-md shadow-ink/5' : 'border-ink/5 bg-panel/60'
      )}
      style={{ height: `${NAVBAR_HEIGHT}px` }}
    >
      <div className="mx-auto h-full px-4">
        <div className="flex h-full items-center justify-between">
          <button
            type="button"
            onClick={() => goTo('inicio')}
            aria-label={t('nav.home')}
            className="cursor-pointer transition-transform duration-300 hover:scale-105"
          >
            <span aria-hidden="true" className="flex items-center gap-2.5 text-left">
              <img src="icons/leo-terracota.png" alt="" className="h-11 w-auto lg:h-14" />
              <span className="leading-tight">
                <span className="block text-lg font-bold text-brand lg:text-xl">Leonardo</span>
                <span className="block text-xs text-muted">{t('hero.role')}</span>
              </span>
            </span>
          </button>

          {/* Desktop */}
          <div className="hidden items-center space-x-1 lg:flex xl:space-x-3">
            {navItems.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => goTo(id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative cursor-pointer rounded-full px-3 py-2 text-sm transition-colors duration-300 xl:text-base',
                    isActive ? 'text-ink' : 'text-ink/80 hover:bg-ink/5 hover:text-ink'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-detail"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              );
            })}

            <div className="pl-2">
              <NavDropdown
                ariaLabel={t('a11y.changeLanguage')}
                tooltip={t('a11y.changeLanguage')}
                trigger={<><Languages className="mr-2 h-4 w-4" /><span className="text-lg">{flag}</span></>}
                options={languageMenu}
                onSelect={changeLanguage}
                menuWidth="w-40"
                buttonClassName="border border-ink/20 px-3 py-2 hover:border-accent hover:text-accent"
              />
            </div>
            <NavDropdown
              ariaLabel={t('nav.downloadCV')}
              trigger={<><Download className="mr-2 h-4 w-4" /><span className="hidden xl:inline">{t('nav.downloadCV')}</span><span className="xl:hidden">CV</span></>}
              options={cvMenu}
              onSelect={downloadCV}
              buttonClassName="bg-brand px-4 py-2 text-white hover:bg-accent"
            />
          </div>

          {/* Mobile */}
          <div className="flex items-center space-x-3 lg:hidden">
            <NavDropdown
              ariaLabel={t('a11y.changeLanguage')}
              trigger={<><Languages className="mr-1 h-4 w-4" /><span className="text-sm">{flag}</span></>}
              options={languageMenu}
              onSelect={changeLanguage}
              menuWidth="w-36"
              showChevron={false}
              buttonClassName="border border-ink/20 p-2"
            />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((value) => !value)}
              aria-label={isMobileMenuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
              aria-expanded={isMobileMenuOpen}
              className="cursor-pointer rounded-full bg-brand p-2 text-white transition-all duration-300 active:scale-90"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? 'close' : 'open'}
                  className="block"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-ink/15 bg-panel shadow-2xl shadow-ink/15 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navItems.map(({ id, label }, i) => (
                <motion.button
                  type="button"
                  key={id}
                  onClick={() => goTo(id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={cn(
                    'block w-full cursor-pointer rounded-lg px-4 py-3 text-left transition-all duration-300',
                    activeSection === id ? 'bg-detail text-ink' : 'text-ink/80 hover:bg-ink/5 hover:text-ink'
                  )}
                >
                  {label}
                </motion.button>
              ))}

              <div className="mt-3 border-t border-ink/15 pt-3">
                <p className="mb-2 px-4 text-sm text-muted">{t('nav.downloadCV')}</p>
                {cvMenu.map((option) => (
                  <button
                    type="button"
                    key={option.value}
                    onClick={() => {
                      downloadCV(option.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center space-x-3 rounded-lg px-4 py-3 text-left text-ink transition-all duration-200 hover:bg-accent/20 hover:text-accent"
                  >
                    <span className="text-lg">{option.flag}</span>
                    <span className="flex-1">{option.label}</span>
                    {option.icon}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
