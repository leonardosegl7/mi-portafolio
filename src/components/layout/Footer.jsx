import React from 'react';
import { useTranslation } from '../../i18n/LanguageProvider';

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-ink/15 px-4 py-6 lg:py-8">
      <img src="icons/leo-terracota.png" alt="" loading="lazy" className="mx-auto mb-3 h-12 w-auto" />
      <p className="text-center text-sm text-muted lg:text-base">
        © {new Date().getFullYear()} {t('footer.copyright')}
      </p>
    </footer>
  );
}
