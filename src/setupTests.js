// jest-dom agrega matchers como toBeInTheDocument()
import '@testing-library/jest-dom';

// jsdom no implementa estas APIs del navegador; framer-motion y Radix las usan.
class IntersectionObserverMock {
  constructor(callback) {
    this.callback = callback;
  }
  observe(target) {
    // Marcar todo como visible para que las animaciones "whileInView" terminen
    this.callback([{ isIntersecting: true, target, intersectionRatio: 1 }]);
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = IntersectionObserverMock;
global.IntersectionObserver = IntersectionObserverMock;
window.ResizeObserver = ResizeObserverMock;
global.ResizeObserver = ResizeObserverMock;

window.matchMedia =
  window.matchMedia ||
  ((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  }));

window.scrollTo = () => {};
