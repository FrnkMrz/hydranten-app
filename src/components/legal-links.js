import { t, lang } from '../services/i18n.js';

/**
 * Links to the static legal pages in public/impressum/ and public/datenschutz/.
 * The pages exist in German and English (#en); every language except German
 * lands on the English version. They open in a new tab so a photo or an edit
 * that only lives in memory is never lost.
 */
export function legalHref(page, language = lang) {
    const path = page === 'privacy' ? './datenschutz/' : './impressum/';
    return language === 'de' ? path : `${path}#en`;
}

export function renderLegalLinks(language = lang) {
    const linkClass = 'inline-flex items-center min-h-[3rem] text-ivory underline underline-offset-4 decoration-ivory/30';
    return `
        <a href="${legalHref('imprint', language)}" target="_blank" rel="noopener" class="${linkClass}" data-legal="imprint">${t('intro.imprint_link')}</a>
        <a href="${legalHref('privacy', language)}" target="_blank" rel="noopener" class="${linkClass}" data-legal="privacy">${t('intro.privacy_link')}</a>`;
}
