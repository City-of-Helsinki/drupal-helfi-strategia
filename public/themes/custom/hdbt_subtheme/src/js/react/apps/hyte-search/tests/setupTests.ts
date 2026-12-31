/// <reference types="vitest/jsdom" />
import { vi } from 'vitest';

const Drupal = {
  t: (key: string) => key,
  formatPlural: (count: number, singular: string, plural: string) =>
    (count === 1 ? singular : plural).replace('@count', String(count)),
};
vi.stubGlobal('Drupal', Drupal);

const drupalSettings = { path: { currentLanguage: 'en' } };
vi.stubGlobal('drupalSettings', drupalSettings);

// HDS produces css parsing errors with jsdom. We don't really care about these.
jsdom.virtualConsole.removeAllListeners('jsdomError');

window.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}

// jsdom does not know the <search> element yet and creates it as an
// HTMLUnknownElement, so React warns that the tag is unrecognised. Browsers
// create it as a plain HTMLElement, so make jsdom's instances report as one.
const createElement = Document.prototype.createElement;
Document.prototype.createElement = function (this: Document, tagName: string, options?: ElementCreationOptions) {
  const element = createElement.call(this, tagName, options);
  if (tagName.toLowerCase() === 'search') {
    Object.defineProperty(element, Symbol.toStringTag, { value: 'HTMLElement' });
  }
  return element;
} as typeof Document.prototype.createElement;
