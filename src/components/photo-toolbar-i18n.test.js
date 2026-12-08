import { describe, expect, it } from 'vitest';
import ar from '../locales/ar.js';
import cs from '../locales/cs.js';
import de from '../locales/de.js';
import en from '../locales/en.js';
import es from '../locales/es.js';
import fr from '../locales/fr.js';
import hr from '../locales/hr.js';
import itLocale from '../locales/it.js';
import ja from '../locales/ja.js';
import ko from '../locales/ko.js';
import nl from '../locales/nl.js';
import pl from '../locales/pl.js';
import pt from '../locales/pt.js';
import tr from '../locales/tr.js';
import zh from '../locales/zh.js';

const locales = { ar, cs, de, en, es, fr, hr, it: itLocale, ja, ko, nl, pl, pt, tr, zh };
const toolbarLabels = ['zoomToggle', 'move', 'undo', 'clear'];

describe('photo toolbar translations', () => {
  it('provides an accessible name for every icon button in all app languages', () => {
    for (const [language, locale] of Object.entries(locales)) {
      for (const label of toolbarLabels) {
        expect(locale.photos[label], `${language}: photos.${label}`).toBeTruthy();
      }
    }
  });
});
