import React, { forwardRef } from 'react';
import { cn } from '../../lib/cn';

const VARIANTS = {
  neutral: 'bg-white/5 border-white/10 text-gray-200',
  teal: 'bg-teal-400/15 border-teal-400/20 text-teal-300',
  blue: 'bg-blue-400/15 border-blue-400/20 text-blue-300'
};

// Etiqueta pequeña (habilidades, tecnologías, tags de proyectos).
// dotClass agrega un punto de color a la izquierda.
export const Chip = forwardRef(function Chip(
  { as: Component = 'span', variant = 'neutral', dotClass, className, children, ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-sm transition-all duration-200',
        VARIANTS[variant],
        className
      )}
      {...props}
    >
      {dotClass && <span className={cn('mr-2 h-1.5 w-1.5 flex-shrink-0 rounded-full', dotClass)} />}
      {children}
    </Component>
  );
});
