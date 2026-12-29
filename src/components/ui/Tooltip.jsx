import React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '../../lib/cn';

// Envuelve la app una sola vez: comparte el retraso entre tooltips vecinos
export const TooltipProvider = ({ children }) => (
  <TooltipPrimitive.Provider delayDuration={250} skipDelayDuration={150}>
    {children}
  </TooltipPrimitive.Provider>
);

// Uso: <Tooltip content="Texto"><button>…</button></Tooltip>
// El hijo debe aceptar ref (botón, enlace o elemento HTML).
export function Tooltip({ content, children, side = 'top', align = 'center', className }) {
  if (!content) return children;

  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={12}
          className={cn(
            'tooltip-content z-[100] max-w-xs rounded-lg border border-white/15 bg-slate-900/95 px-3 py-2 text-sm text-gray-100 shadow-xl shadow-black/40 backdrop-blur-md',
            className
          )}
        >
          {content}
          <TooltipPrimitive.Arrow className="fill-slate-900" width={10} height={5} />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
