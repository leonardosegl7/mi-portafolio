import { Code, Database, Globe, Smartphone, Wrench } from 'lucide-react';
import { toolsList } from './profile';

// Categorías de la sección "Tecnologías". El título sale de translations.<idioma>.technologies.<key>
export const TECH_CATEGORIES = [
  {
    key: 'frontend',
    icon: Globe,
    color: 'bg-brand text-white',
    glow: 'rgb(var(--color-accent) / 0.15)',
    technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'shadcn/ui']
  },
  {
    key: 'backend',
    icon: Code,
    color: 'bg-muted text-white',
    glow: 'rgb(var(--color-muted) / 0.15)',
    technologies: ['Node.js', 'NestJS', 'Express', 'Laravel', 'PHP', 'Java', 'Python']
  },
  {
    key: 'database',
    icon: Database,
    color: 'bg-detail text-ink',
    glow: 'rgb(var(--color-detail) / 0.15)',
    technologies: ['PostgreSQL', 'Supabase', 'Firebase / Firestore', 'Prisma', 'TypeORM']
  },
  {
    key: 'mobile',
    icon: Smartphone,
    color: 'bg-brand text-white',
    glow: 'rgb(var(--color-accent) / 0.15)',
    technologies: ['Kotlin', 'Android Studio', 'Capacitor', 'C / C++']
  },
  {
    key: 'tools',
    icon: Wrench,
    color: 'bg-muted text-white',
    glow: 'rgb(var(--color-muted) / 0.15)',
    technologies: toolsList
  }
];
