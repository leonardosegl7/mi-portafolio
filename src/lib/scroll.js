import { NAVBAR_HEIGHT } from '../data/profile';

// Desplaza suavemente hasta una sección, compensando la altura del navbar fijo
export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
  window.scrollTo({ top, behavior: 'smooth' });
}
