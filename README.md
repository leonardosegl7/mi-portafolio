# Portafolio de Leonardo Serrato

Sitio personal donde presento mi experiencia, las tecnologías que uso y los proyectos en los que he trabajado.

**[Ver el sitio](https://mi-portafolio-e226c.web.app)**

![Pantalla de inicio del portafolio](public/imageportafolio.png)

## Qué incluye

- Versión en español e inglés; el idioma elegido se recuerda en la siguiente visita.
- Carrusel de proyectos con galería de capturas y detalles de cada uno.
- Diseño adaptable, probado desde 280 px de ancho.
- Navegación por teclado, foco visible y respeto a la opción "reducir movimiento" del sistema.
- Descarga del CV en ambos idiomas.

## Tecnologías

| Uso | Herramienta |
| --- | --- |
| Interfaz | React 19, Tailwind CSS |
| Animaciones | Framer Motion |
| Diálogos y tooltips accesibles | Radix UI |
| Iconos y avisos | Lucide, Sonner |
| Pruebas | Jest, React Testing Library |
| Publicación | Firebase Hosting |

## Cómo ejecutarlo

Necesitas Node.js 18 o superior.

```bash
git clone https://github.com/leonardosegl7/mi-portafolio.git
cd mi-portafolio
npm install
npm start
```

Abre http://localhost:3000 en el navegador.

| Comando | Qué hace |
| --- | --- |
| `npm start` | Inicia el entorno de desarrollo |
| `npm test` | Ejecuta las pruebas |
| `npm run build` | Genera la versión de producción en `build/` |

## Estructura

```
src/
  components/   secciones, menú, tarjetas y piezas reutilizables
  data/         proyectos, tecnologías y datos de contacto
  i18n/         textos en español e inglés
  hooks/        lógica compartida
  index.css     paleta de colores y animaciones
```

## Contacto

[LinkedIn](https://www.linkedin.com/in/leonardo-serrato-4a8759373/) · leonardo.segl7@gmail.com
