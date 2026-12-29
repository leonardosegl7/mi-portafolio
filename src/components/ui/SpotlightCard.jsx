import React, { forwardRef, useRef } from 'react';
import { cn } from '../../lib/cn';

// Tarjeta con un brillo que sigue al cursor. glow = color rgba del brillo.
export const SpotlightCard = forwardRef(function SpotlightCard(
  { as: Component = 'div', glow = 'rgba(45, 212, 191, 0.14)', className, style, children, onMouseMove, ...props },
  forwardedRef
) {
  const innerRef = useRef(null);

  const setRefs = (node) => {
    innerRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const handleMouseMove = (event) => {
    const node = innerRef.current;
    if (node) {
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  };

  return (
    <Component
      ref={setRefs}
      onMouseMove={handleMouseMove}
      className={cn(
        'spotlight-card relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-white/25',
        className
      )}
      style={{ '--spot-color': glow, ...style }}
      {...props}
    >
      {children}
    </Component>
  );
});
