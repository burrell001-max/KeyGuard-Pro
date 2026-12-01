// The locale list the React home page needs at runtime.
//
// Every language is registered in src/locales/<code>.json; this module imports
// those files so the browser bundle and the static build never disagree about
// a language's path, native name or writing direction.
//
// HOME_LOCALES lists the locales whose home page scripts/build-pages.mjs
// actually builds (its `homes[]` array). Extend both together when a language
// lands: the dropdown must never offer a home that does not exist.
import en from './locales/en.json';
import es from './locales/es.json';
import nl from './locales/nl.json';
import fr from './locales/fr.json';
import de from './locales/de.json';
import pt from './locales/pt.json';
import it from './locales/it.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';
import ar from './locales/ar.json';
import zh from './locales/zh.json';

export interface SiteLocale {
  code: string;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
  path: string;
  name: string;
}

/** Registry order: the default locale first, then the order the menu shows. */
export const SITE_LOCALES: SiteLocale[] = [en, es, nl, fr, de, pt, it, ja, ko, ar, zh].map(
  (locale) => ({ ...locale, dir: locale.dir === 'rtl' ? 'rtl' : 'ltr' }),
);

/** Locales with a built home page. Keep in sync with homes[] in build-pages.mjs. */
export const HOME_LOCALES = ['en', 'es', 'de', 'fr', 'nl', 'pt'];

/** Same order as the language menu on every static page: default first, then by path. */
export const homeLocales = (): SiteLocale[] =>
  SITE_LOCALES.filter((locale) => HOME_LOCALES.includes(locale.code)).sort((a, b) => {
    if (a.path === b.path) return 0;
    if (a.path === '/') return -1;
    if (b.path === '/') return 1;
    return a.path.localeCompare(b.path);
  });
