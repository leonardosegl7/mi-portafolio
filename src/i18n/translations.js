// Textos del sitio en español e inglés
const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      experience: "Experiencia",
      technologies: "Tecnologías",
      projects: "Proyectos",
      contact: "Contacto",
      downloadCV: "Descargar CV"
    },
    hero: {
      greeting: "Hola, yo soy",
      role: "Desarrollador Front-end",
      subtitle: "React, Next.js y experiencia de usuario",
      ctaProjects: "Ver proyectos",
      ctaContact: "Contáctame",
      description: "Ingeniero en Sistemas Computacionales titulado. Convierto procesos complejos en pantallas fáciles de usar y desarrollo con React y Next.js herramientas para el trabajo diario: puntos de venta, inventarios y gestión de proyectos. También tengo experiencia móvil, con una app Android para CFE."
    },
    about: {
      title: "Sobre mí",
      description: "Me llamo Leonardo, tengo {age} años, soy originario de Morelia, Michoacán y titulado en Ingeniería en Sistemas Computacionales por el Tecnológico de Morelia, con especialidad en Tecnologías de la Nube. También estudié Soporte y Mantenimiento de Equipo de Cómputo en el CONALEP Morelia II. Actualmente trabajo como Desarrollador Full Stack en Softure Consulting, creando sistemas de punto de venta, inventarios y gestión de proyectos, con interfaces mobile first pensadas para que el personal operativo capture información más rápido y con menos errores.",
      skills: "Habilidades/Aptitudes",
      skillsList: [
        "Desarrollo web front-end",
        "Experiencia de usuario (UX)",
        "Desarrollo de apps Android",
        "Integración de APIs",
        "Buena comunicación",
        "Trabajo en equipo",
        "Adaptabilidad",
        "Inglés intermedio"
      ]
    },
    experience: {
      title: "Experiencia Laboral",
      current: "Actualidad",
      items: [
        {
          role: "Desarrollador Full Stack",
          company: "Softure Consulting",
          period: "2025 – {current}",
          bullets: [
            "Desarrollo sistemas de punto de venta (POS) para tiendas y restaurantes con Next.js, NestJS y PostgreSQL, integrados con impresoras térmicas.",
            "Desarrollo módulos de inventario, almacén y gestión de proyectos (Next.js, NestJS, Supabase, Firebase), con apps móviles usando Capacitor.",
            "Construyo interfaces mobile first con componentes reutilizables y design tokens, para que el personal operativo capture información más rápido y con menos errores."
          ]
        },
        {
          role: "Programador móvil",
          company: "Comisión Federal de Electricidad (CFE)",
          period: "2024 – 2025",
          bullets: [
            "Desarrollé una app Android para cortar el suministro eléctrico en medidores mediante un sensor.",
            "Programé en Kotlin y en C (bajo nivel), con Android Studio y Git."
          ]
        },
        {
          role: "Programador web",
          company: "CECATI 35",
          period: "2023 – 2024",
          bullets: [
            "Colaboré en el desarrollo del sitio web institucional con React, Firebase y Git.",
            "Participé en un panel, solo para usuarios autorizados, que permite actualizar imágenes e información en tiempo real sin modificar código."
          ]
        }
      ]
    },
    technologies: {
      title: "Tecnologías y Herramientas",
      frontend: "Frontend",
      backend: "Backend",
      database: "Bases de datos",
      mobile: "Móvil",
      tools: "Herramientas y despliegue"
    },
    projects: {
      title: "Proyectos Destacados",
      private: "Proyecto privado para cliente",
      previous: "Proyectos anteriores",
      next: "Siguientes proyectos",
      goTo: "Ir al grupo de proyectos",
      viewDetails: "Ver detalles",
      close: "Cerrar",
      privateTooltip: "El código pertenece al cliente. Las capturas usan datos de ejemplo.",
      screenshot: "Captura",
      technologies: "Tecnologías",
      cecati: {
        title: "CECATI 35",
        description: "Este proyecto consiste en el desarrollo de un sistema web para la gestión de cursos e información sobre las especialidades del CECATI 35.",
        link: "Ver sitio"
      },
      agro: {
        title: "Sistema de Gestión Agrícola",
        description: "Plataforma web para administrar operaciones agrícolas en varios ranchos: sectores, cuadrillas, registro y validación de actividades de campo, incidencias, almacén, compras y nómina, con dashboard de productividad y control de acceso por roles."
      },
      scrum: {
        title: "Gestión de Proyectos Ágiles (Scrum)",
        description: "Plataforma web para gestionar proyectos con Scrum: tableros Kanban configurables, sprints, vista Gantt, control de costos e ingresos por proyecto y portal para clientes. Incluye roles y permisos, y notificaciones en tiempo real."
      },
      pos: {
        title: "Punto de Venta para Restaurantes",
        description: "POS web con mapa de mesas en tiempo real, comandas por mesa, para llevar y delivery con asignación de repartidores, pantallas de cocina y barra, e impresión de tickets. Incluye caja, inventario y reportes."
      },
      warehouse: {
        title: "Sistema de Gestión de Almacén",
        description: "Plataforma web para el inventario de varios almacenes: catálogo con SKU y código de barras, movimientos de stock, órdenes de compra, cuentas por pagar y productores. Dashboard con KPIs, alertas de stock bajo y exportación a Excel/CSV/PDF."
      },
      portfolio: {
        title: "Portafolio Personal",
        description: "Portafolio web interactivo y responsivo desarrollado con React, que muestra mis habilidades, proyectos y experiencia profesional con un diseño moderno y animaciones fluidas.",
        link: "Ver proyecto actual"
      }
    },
    contact: {
      title: "Contacto",
      description: "¿Tienes un proyecto en mente? ¡Me encantaría conocer más sobre él y ayudarte a hacerlo realidad!",
      email: "Correo",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      linkedinText: "Visita mi perfil de LinkedIn",
      location: "Ubicación",
      locationText: "Morelia, Michoacán",
      copy: "Copiar",
      copied: "¡Copiado!",
      copiedToast: "Copiado al portapapeles",
      copyError: "No se pudo copiar",
      sendEmail: "Enviar correo",
      openWhatsApp: "Abrir WhatsApp",
      openLinkedIn: "Abrir LinkedIn"
    },
    footer: {
      copyright: "Leonardo. Todos los derechos reservados."
    },
    cv: {
      spanish: "CV en Español",
      english: "CV in English"
    },
    carousel: {
      photo: "Foto",
      previous: "Foto anterior",
      next: "Foto siguiente",
      goTo: "Ir a la foto"
    },
    a11y: {
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      changeLanguage: "Cambiar idioma",
      backToTop: "Volver arriba"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      technologies: "Technologies",
      projects: "Projects",
      contact: "Contact",
      downloadCV: "Download CV"
    },
    hero: {
      greeting: "Hello, I'm",
      role: "Front-end Developer",
      subtitle: "React, Next.js and user experience",
      ctaProjects: "View projects",
      ctaContact: "Contact me",
      description: "I'm a Computer Systems Engineer. I turn complex processes into easy-to-use screens and use React and Next.js to build everyday business tools: point-of-sale, inventory and project management systems. I also have mobile experience, having built an Android app for CFE (Mexico's Federal Electricity Commission)."
    },
    about: {
      title: "About Me",
      description: "My name is Leonardo. I'm {age} years old and I'm from Morelia, Michoacán, Mexico. I hold a degree in Computer Systems Engineering from Tecnológico de Morelia, with a specialization in Cloud Technologies, and I also studied Computer Equipment Support and Maintenance at CONALEP Morelia II. I currently work as a Full Stack Developer at Softure Consulting, building point-of-sale, inventory and project management systems with mobile-first interfaces that help operations staff capture data faster and with fewer errors.",
      skills: "Skills",
      skillsList: [
        "Front-end web development",
        "User experience (UX)",
        "Android app development",
        "API integration",
        "Communication",
        "Teamwork",
        "Adaptability",
        "Intermediate English"
      ]
    },
    experience: {
      title: "Work Experience",
      current: "Present",
      items: [
        {
          role: "Full Stack Developer",
          company: "Softure Consulting",
          period: "2025 – {current}",
          bullets: [
            "Build point-of-sale (POS) systems for stores and restaurants with Next.js, NestJS and PostgreSQL, integrated with thermal printers.",
            "Develop inventory, warehouse and project management modules (Next.js, NestJS, Supabase, Firebase), with mobile apps built on Capacitor.",
            "Design mobile-first interfaces with reusable components and design tokens, helping operations staff capture data faster and with fewer errors."
          ]
        },
        {
          role: "Mobile Developer",
          company: "Comisión Federal de Electricidad (CFE)",
          period: "2024 – 2025",
          bullets: [
            "Built an Android app that cuts off the power supply at electric meters using a sensor.",
            "Programmed in Kotlin and low-level C using Android Studio and Git."
          ]
        },
        {
          role: "Web Developer",
          company: "CECATI 35",
          period: "2023 – 2024",
          bullets: [
            "Contributed to the institution's website using React, Firebase and Git.",
            "Worked on an admin panel, restricted to authorized users, for updating images and content in real time without code changes."
          ]
        }
      ]
    },
    technologies: {
      title: "Technologies & Tools",
      frontend: "Frontend",
      backend: "Backend",
      database: "Databases",
      mobile: "Mobile",
      tools: "Tools & Deployment"
    },
    projects: {
      title: "Featured Projects",
      private: "Private client project",
      previous: "Previous projects",
      next: "Next projects",
      goTo: "Go to project group",
      viewDetails: "View details",
      close: "Close",
      privateTooltip: "The code belongs to the client. Screenshots use sample data.",
      screenshot: "Screenshot",
      technologies: "Technologies",
      cecati: {
        title: "CECATI 35",
        description: "Web system for managing courses and sharing information about the training programs offered by CECATI 35.",
        link: "Visit site"
      },
      agro: {
        title: "Agricultural Management System",
        description: "Web platform to manage agricultural operations across multiple ranches: sectors, crews, field-activity logging and validation, incidents, warehouse, purchasing and payroll, with a productivity dashboard and role-based access control."
      },
      scrum: {
        title: "Agile Project Management (Scrum)",
        description: "Web platform for managing projects with Scrum: configurable Kanban boards, sprints, Gantt view, per-project cost and income tracking, and a client portal. Includes roles, permissions and real-time notifications."
      },
      pos: {
        title: "Restaurant Point of Sale",
        description: "Web-based POS with a real-time table map, per-table orders, takeaway and delivery with driver assignment, kitchen and bar displays, and ticket printing. Includes cash register, inventory and reports."
      },
      warehouse: {
        title: "Warehouse Management System",
        description: "Web platform for multi-warehouse inventory: catalog with SKUs and barcodes, stock movements, purchase orders, accounts payable and producers. KPI dashboard, low-stock alerts and Excel/CSV/PDF export."
      },
      portfolio: {
        title: "Personal Portfolio",
        description: "Interactive and responsive web portfolio developed with React, showcasing my skills, projects, and professional experience with a modern design and smooth animations.",
        link: "View this project"
      }
    },
    contact: {
      title: "Contact",
      description: "Have a project in mind? I'd love to hear about it and help bring it to life!",
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      linkedinText: "Visit my LinkedIn profile",
      location: "Location",
      locationText: "Morelia, Michoacán, Mexico",
      copy: "Copy",
      copied: "Copied!",
      copiedToast: "Copied to clipboard",
      copyError: "Could not copy",
      sendEmail: "Send email",
      openWhatsApp: "Open WhatsApp",
      openLinkedIn: "Open LinkedIn"
    },
    footer: {
      copyright: "Leonardo. All rights reserved."
    },
    cv: {
      spanish: "Spanish CV",
      english: "English CV"
    },
    carousel: {
      photo: "Photo",
      previous: "Previous photo",
      next: "Next photo",
      goTo: "Go to photo"
    },
    a11y: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      changeLanguage: "Change language",
      backToTop: "Back to top"
    }
  }
};

export default translations;
