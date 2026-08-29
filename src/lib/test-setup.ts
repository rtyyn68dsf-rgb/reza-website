import "@testing-library/jest-dom/vitest";

/**
 * jsdom kent `IntersectionObserver` niet. `<Reveal>` gebruikt hem om
 * content te onthullen zodra die in beeld komt; zonder deze stub crasht
 * elke componenttest die Reveal (direct of indirect) rendert.
 *
 * De stub roept de callback bewust niet aan: componenttests controleren de
 * gerenderde structuur, niet de animatie. Wie het zichtbaar-worden zelf
 * wil testen, vervangt `observe` binnen die ene test.
 */
class IntersectionObserverStub implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: ReadonlyArray<number> = [];
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

if (typeof globalThis.IntersectionObserver === "undefined") {
  globalThis.IntersectionObserver = IntersectionObserverStub as unknown as typeof IntersectionObserver;
}
