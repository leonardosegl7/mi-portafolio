import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Tooltip } from './Tooltip';
import { useTranslation } from '../../i18n/LanguageProvider';
import { cn } from '../../lib/cn';

const COPIED_RESET_MS = 1800;

// Botón que copia un texto, cambia a una palomita y muestra un toast
export function CopyButton({ value, label, className }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), COPIED_RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(t('contact.copiedToast'), { description: value });
    } catch {
      toast.error(t('contact.copyError'));
    }
  };

  return (
    <Tooltip content={copied ? t('contact.copied') : `${t('contact.copy')} ${label.toLowerCase()}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`${t('contact.copy')} ${label.toLowerCase()}`}
        className={cn(
          'relative flex h-9 w-9 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-200 hover:border-teal-400/60 hover:text-teal-300 active:scale-90',
          copied && 'border-teal-400/60 text-teal-300',
          className
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'check' : 'copy'}
            initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.4, opacity: 0, rotate: 45 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </Tooltip>
  );
}
