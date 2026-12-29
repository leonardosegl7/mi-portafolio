import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Aparece con un desplazamiento suave cuando entra en pantalla (una sola vez)
export function Reveal({ children, delay = 0, y = 24, className, as = 'div', ...props }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...props}
    >
      {children}
    </Component>
  );
}

// Contenedor que anima a sus hijos <StaggerItem> uno tras otro.
// Usa animate controlado (no whileInView) para que los hijos que se monten después,
// p. ej. al cambiar de idioma, también queden visibles.
export function Stagger({ children, className, as = 'div', stagger = 0.08, ...props }) {
  const Component = motion[as];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <Component
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...props}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className, as = 'div', ...props }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
