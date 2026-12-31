// Datos personales y constantes del sitio

export const NAVBAR_HEIGHT = 80;

export const CAROUSEL_PHOTOS = [
  'Ing_Leonardo.jpg',
  'Tacos.jpg',
  'NUBE_TOGA.jpg',
  'Perfil.jpg',
  'Happy.jpg',
  'Graduacion.jpg',
  'Boda_Playa.jpg'
];

export const developerInfo = {
  email: "leonardo.segl7@gmail.com",
  phoneDisplay: "+52 443 169 3072",
  whatsapp: "https://wa.me/524431693072",
  linkedin: "https://www.linkedin.com/in/leonardo-serrato-4a8759373/",
  cvUrls: {
    es: "/CV Leonardo Serrato.pdf",
    en: "/CV Leonardo Serrato EN.pdf"
  }
};

// Fecha de nacimiento: la edad se actualiza sola cada 16 de junio
export const BIRTH_DATE = { year: 2001, month: 6, day: 16 };

export const getAge = (today = new Date()) => {
  const { year, month, day } = BIRTH_DATE;
  let age = today.getFullYear() - year;
  const beforeBirthday =
    today.getMonth() + 1 < month ||
    (today.getMonth() + 1 === month && today.getDate() < day);
  if (beforeBirthday) age -= 1;
  return age;
};

export const SECTION_IDS = ['inicio', 'sobre-mi', 'experiencia', 'tecnologias', 'proyectos', 'contacto'];

export const toolsList = [
  "Git", "GitHub", "Docker", "Postman", "Vercel", "Render", "VS Code", "Figma", "pnpm", "Turborepo"
];

export const languageOptions = [
  { value: 'es', label: 'Español', flag: '🇪🇸' },
  { value: 'en', label: 'English', flag: '🇺🇸' }
];
