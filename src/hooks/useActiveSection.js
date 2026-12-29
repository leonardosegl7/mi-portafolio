import { useEffect, useState } from 'react';
import { NAVBAR_HEIGHT } from '../data/profile';

const BOTTOM_TOLERANCE_PX = 4;

// Devuelve el id de la sección visible para resaltarla en el navbar.
// Si se llegó al final de la página se activa la última sección: así una sección
// final corta (Contacto) también se ilumina aunque nunca llegue a la parte de arriba.
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE_PX;

      if (atBottom) {
        setActive(sectionIds[sectionIds.length - 1]);
        return;
      }

      const scrollPosition = window.scrollY + NAVBAR_HEIGHT + 50;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && scrollPosition >= element.getBoundingClientRect().top + window.scrollY) {
          current = id;
        }
      }
      setActive(current);
    };

    // requestAnimationFrame evita recalcular en cada evento de scroll
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  return active;
}
