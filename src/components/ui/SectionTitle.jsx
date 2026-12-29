import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

// Título de sección con subrayado que se dibuja al entrar en pantalla
export function SectionTitle({ children, align = 'center', className }) {
  const centered = align === 'center';
  return (
    <div className={cn('mb-8 lg:mb-10', centered ? 'text-center' : 'text-center lg:text-left', className)}>
      <motion.h2
        className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.h2>
      <motion.span
        aria-hidden="true"
        className={cn(
          'mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-blue-400',
          centered ? 'mx-auto origin-center' : 'mx-auto lg:mx-0 origin-left'
        )}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      />
    </div>
  );
}
