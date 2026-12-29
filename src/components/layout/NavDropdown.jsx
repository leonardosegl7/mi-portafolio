import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Tooltip } from '../ui/Tooltip';
import { useClickOutside } from '../../hooks/useClickOutside';
import { cn } from '../../lib/cn';

// Menú desplegable del navbar (idioma, CV). Se cierra al elegir, al hacer clic fuera o con Escape.
// trigger: contenido del botón · options: [{ value, label, flag, icon?, active? }]
export function NavDropdown({ trigger, options, onSelect, ariaLabel, tooltip, buttonClassName, optionClassName, menuWidth = 'w-48', showChevron = true }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(containerRef, close, open);

  return (
    <div ref={containerRef} className="relative">
      <Tooltip content={open ? null : tooltip} side="bottom">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-haspopup="menu"
          className={cn(
            'flex cursor-pointer items-center rounded-full font-medium text-white transition-all duration-300 hover:scale-105 active:scale-95',
            buttonClassName
          )}
        >
          {trigger}
          {showChevron && (
            <ChevronDown className={cn('ml-2 h-4 w-4 transition-transform duration-200', open && 'rotate-180')} />
          )}
        </button>
      </Tooltip>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute right-0 top-full z-50 mt-2 origin-top-right overflow-hidden rounded-xl border border-white/20 bg-gray-900/95 shadow-2xl backdrop-blur-lg',
              menuWidth
            )}
          >
            {options.map((option) => (
              <button
                type="button"
                role="menuitem"
                key={option.value}
                onClick={() => {
                  onSelect(option.value);
                  close();
                }}
                className={cn(
                  'flex w-full cursor-pointer items-center space-x-3 border-b border-white/10 px-4 py-3 text-left transition-all duration-200 last:border-b-0',
                  option.active ? 'bg-white/10 text-teal-300' : 'text-white hover:bg-white/10 hover:pl-5',
                  optionClassName
                )}
              >
                <span className="text-lg">{option.flag}</span>
                <span className="flex-1">{option.label}</span>
                {option.icon}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
