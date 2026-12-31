import { render, screen, fireEvent, within, renderHook, act, waitFor } from '@testing-library/react';
import App from './App';
import { getAge } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';

beforeEach(() => {
  localStorage.clear();
});

test('muestra el nombre y las secciones principales', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Leonardo' })).toBeInTheDocument();
  ['inicio', 'sobre-mi', 'tecnologias', 'proyectos', 'contacto'].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test('el enlace de WhatsApp incluye el código de país', () => {
  render(<App />);
  const link = screen.getByText('+52 443 169 3072').closest('a');
  expect(link).toHaveAttribute('href', 'https://wa.me/524431693072');
});

test('cambiar de idioma traduce la página y se guarda', () => {
  localStorage.setItem('portfolio-language', 'es');
  render(<App />);
  expect(screen.getByText('Hola, yo soy')).toBeInTheDocument();

  fireEvent.click(screen.getAllByLabelText('Cambiar idioma')[0]);
  // escritorio y móvil comparten el estado del menú; en jsdom se renderizan ambos
  fireEvent.click(screen.getAllByText('English')[0]);

  expect(screen.getByText("Hello, I'm")).toBeInTheDocument();
  expect(localStorage.getItem('portfolio-language')).toBe('en');
  expect(document.documentElement.lang).toBe('en');
});

test('la edad cambia cada 16 de junio', () => {
  expect(getAge(new Date(2026, 5, 15))).toBe(24); // 15 jun 2026
  expect(getAge(new Date(2026, 5, 16))).toBe(25); // 16 jun 2026
  expect(getAge(new Date(2026, 11, 29))).toBe(25);
});

test('el carrusel de proyectos avanza con las flechas', () => {
  localStorage.setItem('portfolio-language', 'es');
  render(<App />);
  const region = screen.getByRole('region', { name: 'Proyectos Destacados' });
  const dots = within(region).getAllByLabelText(/Ir al grupo de proyectos/);
  expect(dots[0]).toHaveAttribute('aria-current', 'true');

  fireEvent.click(within(region).getByLabelText('Siguientes proyectos'));
  expect(dots[1]).toHaveAttribute('aria-current', 'true');

  fireEvent.click(within(region).getByLabelText('Proyectos anteriores'));
  expect(dots[0]).toHaveAttribute('aria-current', 'true');
});

test('Contacto se ilumina al llegar al final aunque sea una sección corta', () => {
  const ids = ['inicio', 'contacto'];
  Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 5000 });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });

  window.scrollY = 0;
  const { result } = renderHook(() => useActiveSection(ids));
  expect(result.current).toBe('inicio');

  // Al fondo de la página: contacto nunca llega arriba, pero debe activarse
  window.scrollY = 4200;
  act(() => {
    window.dispatchEvent(new Event('scroll'));
  });
  return waitFor(() => expect(result.current).toBe('contacto'));
});

test('ver detalles abre el diálogo con la galería de capturas', async () => {
  localStorage.setItem('portfolio-language', 'es');
  render(<App />);
  fireEvent.click(screen.getByLabelText('Ver detalles: Punto de Venta para Restaurantes'));

  const dialog = await screen.findByRole('dialog');
  expect(within(dialog).getByRole('heading', { name: 'Punto de Venta para Restaurantes' })).toBeInTheDocument();
  expect(within(dialog).getAllByLabelText(/^Captura \d$/)).toHaveLength(3);

  fireEvent.click(within(dialog).getByLabelText('Cerrar'));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

test('el botón de copiar copia el correo', async () => {
  localStorage.setItem('portfolio-language', 'es');
  const writeText = jest.fn().mockResolvedValue();
  Object.assign(navigator, { clipboard: { writeText } });
  render(<App />);

  fireEvent.click(screen.getByLabelText('Copiar correo'));
  await waitFor(() => expect(writeText).toHaveBeenCalledWith('leonardo.segl7@gmail.com'));
  expect(await screen.findByText('Copiado al portapapeles')).toBeInTheDocument();
});

test('las imágenes bloquean el menú contextual y el arrastre, el texto no', () => {
  localStorage.setItem('portfolio-language', 'es');
  render(<App />);
  const photo = screen.getByAltText(/^Leonardo - /);
  // fireEvent devuelve false cuando se llamó a preventDefault
  expect(fireEvent.contextMenu(photo)).toBe(false);
  expect(fireEvent.dragStart(photo)).toBe(false);
  expect(fireEvent.contextMenu(screen.getByText('Hola, yo soy'))).toBe(true);
});
