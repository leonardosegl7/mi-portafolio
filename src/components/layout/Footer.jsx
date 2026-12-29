import React from 'react';
import { useTranslation } from '../../i18n/LanguageProvider';

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-white/10 px-4 py-6 lg:py-8">
      <p className="text-center text-sm text-gray-400 lg:text-base">
        © {new Date().getFullYear()} {t('footer.copyright')}
      </p>
    </footer>
  );
}
