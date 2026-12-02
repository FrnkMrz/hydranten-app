import { t, lang } from '../services/i18n.js';
import { icon } from './icons.js';

/**
 * Languages the docs (/help/) are available in: one per file in help/text/.
 * tests/help-docs.test.js checks that this list matches. German lives at /help/,
 * every other docs language at /help/<lang>/. App languages without docs yet
 * land on the English docs.
 */
const helpTextFiles = import.meta.glob('../../help/text/*.json', { eager: true });
export const DOCS_LANGUAGES = Object.keys(helpTextFiles)
    .map((path) => path.match(/\/([^/]+)\.json$/)?.[1])
    .filter(Boolean)
    .sort();

export function helpHref(language = lang) {
    if (language === 'de') return './help/';
    return `./help/${DOCS_LANGUAGES.includes(language) ? language : 'en'}/`;
}

/**
 * Link to the docs. It opens in a new tab so a photo or an edit that only
 * lives in memory is never lost.
 */
export function renderHelpLink(language = lang) {
    return `<a href="${helpHref(language)}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-ivory underline underline-offset-4 decoration-ivory/30" data-help-link>
        ${icon('question', 'w-4 h-4')} ${t('intro.help_link')}
    </a>`;
}
