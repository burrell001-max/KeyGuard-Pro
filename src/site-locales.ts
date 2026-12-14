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

/**
 * Guide links in the home page footer. Labels are the card headings already
 * used on the translated guide pages, so the home page links to the guides in
 * the same words the guides themselves use. Hrefs carry no locale prefix;
 * the page adds it.
 *
 * A guide that exists only in English is marked `english: true`. Its label then
 * carries "(en)" and the link carries hreflang="en", which is what
 * scripts/check-links.mjs requires of a link that leaves the page's language.
 */
export const GUIDE_LINKS: Record<
  string,
  { heading: string; links: { href: string; label: string; english?: boolean }[] }
> = {
  en: {
    heading: 'Guides',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'How to Create a Strong Password' },
      { href: '/guides/password-entropy-explained.html', label: 'Password Entropy Explained' },
      { href: '/guides/password-managers-explained.html', label: 'Password Managers Explained' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Two-Factor Authentication Setup' },
      { href: '/guides/master-password-guide.html', label: 'How to Create a Strong Master Password' },
    ],
  },
  de: {
    heading: 'Ratgeber',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'Ein starkes Passwort erstellen (en)', english: true },
      { href: '/guides/password-entropy-explained.html', label: 'Passwortentropie erklärt' },
      { href: '/guides/password-managers-explained.html', label: 'Passwortmanager erklärt' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Zwei-Faktor-Authentifizierung einrichten' },
      { href: '/guides/master-password-guide.html', label: 'Ein starkes Master-Passwort erstellen' },
    ],
  },
  es: {
    heading: 'Guías',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'Cómo crear una contraseña fuerte (en)', english: true },
      { href: '/guides/password-entropy-explained.html', label: 'La entropía de las contraseñas explicada' },
      { href: '/guides/password-managers-explained.html', label: 'Los gestores de contraseñas explicados' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Configurar la autenticación en dos pasos' },
      { href: '/guides/master-password-guide.html', label: 'Cómo crear una contraseña maestra fuerte' },
    ],
  },
  fr: {
    heading: 'Guides',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'Comment créer un mot de passe solide (en)', english: true },
      { href: '/guides/password-entropy-explained.html', label: "L'entropie des mots de passe expliquée" },
      { href: '/guides/password-managers-explained.html', label: 'Les gestionnaires de mots de passe expliqués' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Mettre en place la double authentification' },
      { href: '/guides/master-password-guide.html', label: 'Comment créer un mot de passe principal solide' },
    ],
  },
  nl: {
    heading: 'Gidsen',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'Een sterk wachtwoord maken (en)', english: true },
      { href: '/guides/password-entropy-explained.html', label: 'Wachtwoordentropie uitgelegd' },
      { href: '/guides/password-managers-explained.html', label: 'Wachtwoordmanagers uitgelegd' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Tweestapsverificatie instellen' },
      { href: '/guides/master-password-guide.html', label: 'Een sterk masterwachtwoord maken' },
    ],
  },
  pt: {
    heading: 'Guias',
    links: [
      { href: '/guides/how-to-create-a-strong-password.html', label: 'Como criar uma senha forte (en)', english: true },
      { href: '/guides/password-entropy-explained.html', label: 'A entropia das senhas explicada' },
      { href: '/guides/password-managers-explained.html', label: 'Gerenciadores de senhas explicados' },
      { href: '/guides/two-factor-authentication-setup.html', label: 'Como ativar a autenticação em dois fatores' },
      { href: '/guides/master-password-guide.html', label: 'Como criar uma senha principal forte' },
    ],
  },
};
