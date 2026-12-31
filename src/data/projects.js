// Clases completas (no generadas dinámicamente) para que Tailwind las detecte
export const ACCENTS = {
  primary: {
    border: 'hover:border-accent/50',
    tag: 'bg-accent/20 text-accent',
    link: 'text-accent hover:text-ink'
  },
  secondary: {
    border: 'hover:border-muted/50',
    tag: 'bg-muted/20 text-muted',
    link: 'text-muted hover:text-ink'
  }
};

// Proyectos: textos en translations.<idioma>.projects.<key>
// - href: enlace externo · scrollTop: botón al inicio · private: proyecto de cliente sin enlace
// - screenshot: captura de una app (se alinea arriba a la izquierda)
// - gallery: capturas que se muestran en el diálogo de detalles (datos de ejemplo)
export const PROJECTS = [
  {
    key: 'cecati',
    image: 'Portada Cecati.jpg',
    tags: ["React", "Tailwind CSS", "Node.js", "Firebase", "Git"],
    accent: 'primary',
    href: 'https://cecati35.edu.mx/'
  },
  {
    key: 'pos',
    image: 'projects/pos-1.jpg',
    gallery: ['projects/pos-1.jpg', 'projects/pos-2.jpg', 'projects/pos-3.jpg'],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Socket.io", "NestJS"],
    accent: 'primary',
    screenshot: true,
    private: true
  },
  {
    key: 'agro',
    image: 'projects/agricola-1.jpg',
    gallery: ['projects/agricola-1.jpg', 'projects/agricola-2.jpg', 'projects/agricola-3.jpg'],
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Zustand"],
    accent: 'primary',
    screenshot: true,
    private: true
  },
  {
    key: 'scrum',
    image: 'projects/scrum-1.jpg',
    gallery: ['projects/scrum-1.jpg', 'projects/scrum-2.jpg', 'projects/scrum-3.jpg'],
    tags: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS", "shadcn/ui"],
    accent: 'secondary',
    screenshot: true,
    private: true
  },
  {
    key: 'warehouse',
    image: 'projects/almacen-1.jpg',
    gallery: ['projects/almacen-1.jpg', 'projects/almacen-2.jpg', 'projects/almacen-3.jpg'],
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui"],
    accent: 'secondary',
    screenshot: true,
    private: true
  },
  {
    key: 'portfolio',
    image: 'imageportafolio.png',
    tags: ["React", "Tailwind CSS", "Lucide React", "Responsive"],
    accent: 'secondary',
    scrollTop: true
  }
];
