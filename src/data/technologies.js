import { Code, Database, Globe, Smartphone, Wrench } from 'lucide-react';
import { toolsList } from './profile';

// Categorías de la sección "Tecnologías". El título sale de translations.<idioma>.technologies.<key>
export const TECH_CATEGORIES = [
  {
    key: 'frontend',
    icon: Globe,
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(56, 189, 248, 0.15)',
    technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'shadcn/ui']
  },
  {
    key: 'backend',
    icon: Code,
    color: 'from-green-500 to-emerald-500',
    glow: 'rgba(52, 211, 153, 0.15)',
    technologies: ['Node.js', 'NestJS', 'Express', 'Laravel', 'PHP', 'Java', 'Python']
  },
  {
    key: 'database',
    icon: Database,
    color: 'from-purple-500 to-violet-500',
    glow: 'rgba(167, 139, 250, 0.15)',
    technologies: ['PostgreSQL', 'Supabase', 'Firebase / Firestore', 'Prisma', 'TypeORM']
  },
  {
    key: 'mobile',
    icon: Smartphone,
    color: 'from-rose-500 to-pink-500',
    glow: 'rgba(244, 114, 182, 0.15)',
    technologies: ['Kotlin', 'Android Studio', 'Capacitor', 'C / C++']
  },
  {
    key: 'tools',
    icon: Wrench,
    color: 'from-amber-500 to-orange-500',
    glow: 'rgba(251, 191, 36, 0.15)',
    technologies: toolsList
  }
];
