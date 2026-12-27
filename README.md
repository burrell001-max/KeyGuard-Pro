# KeyGuard Pro

**Free password generator, passphrase generator, strength checker and breach check** — all client-side, with no backend and no accounts.

Live site: https://keyguard-pro.xyz/

Built and maintained by Kent Williams. See `/about.html` for how the tools and guides are produced.

## How the site is built

The home page is a React app (`src/`) compiled by Vite into a single self-contained HTML file. Every other page is static HTML in `pages/`, composed with the shared partials in `src/partials/` and written into `dist/` by `scripts/build-pages.mjs`, which runs as part of `npm run build`. GitHub Actions (`.github/workflows/main.yml`) runs `npm ci` and `npm run build` on every push to `main`, then publishes `dist/` to GitHub Pages.

```
index.html            Vite entry point (do not edit content here; the app lives in src/)
src/
  App.tsx             the generator, strength checker, FAQ and contact UI
  main.tsx            React mount
  index.css           Tailwind import and small custom styles
pages/                the static pages, composed into dist/ by the build — edit content here
  about.html, contact.html, faq.html, guides.html, cookies.html,
  privacy-policy.html, privacy.html (redirect), terms.html, 404.html
  passphrase-generator.html, breach-check.html
  guides/*.html       the eight password-security guides
  es/                 the Spanish pages written so far: about, contact, faq, guides, 404, privacy-policy, terms
src/partials/         site-nav.html, site-footer.html and ad-slot.html — shared by every page
scripts/              pages.mjs composes partials; build-pages.mjs and build-sitemap.mjs write dist/; check-links.mjs verifies the cross-language marks
public/               copied as-is into dist/: ads.txt, robots.txt, og-image.png
CNAME                 custom domain
```

Only `pages/`, `public/` and the Vite entry are deployed. Old duplicate pages used to sit at the repository root; they have been removed, so editing a root-level `about.html` no longer does anything.

### Shared navigation and footer

The nav and footer every static page repeats live once, in `src/partials/`. A page pulls them in with a line of its own:

```html
<!-- @include site-nav -->
...
<!-- @include site-footer -->
```

The FAQ page adds `class="crumb"` to the nav include; `404.html` uses `site-footer-compact.html`, its shorter footer. Change a partial and every page follows. `npm run dev` composes pages on the fly from `pages/`, so there is nothing to rebuild; a page with no include line, such as the Search Console verification file or the `privacy.html` redirect, is passed through untouched.

### Translations

`src/locales/*.json` registers each language: `code` (also its directory name), `htmlLang`, `dir`, `path` (`/` for English, `/es/` and so on for the rest) and `name`, which the switcher shows. English is the default and stays at the site root.

A translated page is a copy of the English page in `pages/<code>/`, with the same file name: `pages/es/about.html` builds to `/es/about.html`. Nothing else has to be wired up:

- The nav and footer come from `src/partials/<code>/`, falling back to the English partials for anything not translated yet. The nav ends with the language dropdown, which the `{{languageMenu}}` token renders in every page. Each option points at this exact page in its own locale, so switching language never lands on a different page. Only locales that actually have the page are listed, so every option works and a page that exists in one language shows no control at all. The React home page carries its own copy in `src/App.tsx`.
- Reciprocal `<link rel="alternate" hreflang>` tags are added to both language versions, with English as `x-default`.
- `<html lang>`, the title, the description, the canonical URL and the `og:*` values are set in the translated page itself.

The sitemap picks the new page up on its own. Link only to pages that exist, and mark every link that leaves the language of the page: the Spanish nav and footer carry `hreflang="en"`, a `(en)` marker and the title `Contenido en inglés` on the pages that are not translated yet, and the bodies of the translated pages do the same for the links inside their paragraphs.

`scripts/check-links.mjs` runs as part of `npm run build` and fails it, naming the page and line, when those marks stop being true: a link that leaves a translated page without `hreflang="en"` and `(en)`, or a link that still carries them for a page that now has a translation (add `pages/es/<page>.html`, point the link at `/es/<page>.html`, drop the mark). So translating a page never leaves a stale `(en)` behind, and no link promises Spanish that is not there. The language switcher is exempt because it declares the other language with `lang` and is meant to leave the page.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
npm run preview  # serves the built dist/
```

Node 20 or newer is expected, matching the Actions workflow.

## Adding a guide

1. Copy an existing file in `pages/guides/`, for example `passkeys-vs-passwords.html`.
2. Give it a unique `<title>` under 60 characters and a unique description of 110–155 characters.
3. Update the byline (`By <a href="/about.html">Kent Williams</a>`), the `datePublished` / `dateModified` values in the Article JSON-LD, the visible date, and the `Last reviewed: ...` line just above `<!-- @include site-footer -->`. Bump `dateModified` and that line whenever you revise a guide.
4. Add three or more internal links and a related-guides block.
5. Nothing for the sitemap: it is generated from `pages/`, so the new guide is listed automatically.
6. Add a card to `pages/guides.html`.

## Analytics, ads and consent

- One Google AdSense tag, `ca-pub-5783852883880667`, appears once per page in the `<head>`, after the Consent Mode defaults.
- Consent defaults are set before every Google script: denied for the EEA, UK and Switzerland, granted elsewhere; Google's own consent message collects the choice.
- Google Analytics 4 is loaded through `gtag.js` (`G-N473YVT4LP`). Google Tag Manager was removed to avoid duplicate pageviews.
- GoatCounter (`keyguardpro.goatcounter.com`) counts page views on every page and sets no cookies. It is the last tag in the `<head>`, after the Google scripts, so it never delays consent defaults. Both the Privacy Policy and the Cookie Policy disclose it; update them together if the account changes.
- Do not add `<ins class="adsbygoogle">` units until the AdSense account is approved. The height-locked containers are already in place: the React home uses `.ad-slot` from `src/index.css`, and the English content pages include `src/partials/ad-slot.html`, a 300x250 `<aside>` with inline styles. Put the unit inside one and nothing around it moves.
- Social sharing uses `public/og-image.png` (1200×630). Every page points at it with `og:image` and `twitter:image`; replace that one file to restyle link previews.

## Search engines

- `public/robots.txt` allows every crawler and names `AdsBot-Google` and `Mediapartners-Google` explicitly so ad review is never blocked. `dist/sitemap.xml` is generated by `scripts/build-sitemap.mjs` from `pages/` and `src/locales/`; it lists every public page except `404.html`, the `privacy.html` redirect and the Search Console file, and adds `xhtml:link` alternates wherever a page has a translation. It carries no `<lastmod>`: the deploy checks out a shallow clone, where every file looks last touched on the deploy date, so the local and deployed files would disagree. The same output everywhere is worth more than a date that may be wrong; if a deploy ever gets full history, add the dates there and on local builds together.
- Search Console is verified with `pages/googled689e5fb78af45db.html`.
- Bing and Yahoo are reached through IndexNow. The key is `c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f`. Its key file is committed at the repository root as `c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f.txt` and in `public/c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f.txt`, so it is publicly readable at `https://keyguard-pro.xyz/c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f.txt`.
- `.github/workflows/indexnow.yml` submits every URL in `https://keyguard-pro.xyz/sitemap.xml` to IndexNow on the first day of each month at 06:00 UTC (`cron: "0 6 1 * *"`), and it can also be started by hand with `workflow_dispatch`. It sends batches of up to 10,000 URLs and skips URLs whose host is not `keyguard-pro.xyz`. The workflow needs the repository secret `INDEX_NOW_API_KEY` set to `c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f` in Settings -> Secrets and variables -> Actions.
- To submit only the URLs that changed after a deploy, run:

```bash
KEY=c7a9e2f4b8d1a6c3e5f0b9a2d7c4e8f
curl -sS -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"keyguard-pro.xyz\",\"key\":\"$KEY\",\"keyLocation\":\"https://keyguard-pro.xyz/$KEY.txt\",\"urlList\":[\"https://keyguard-pro.xyz/\",\"https://keyguard-pro.xyz/guides.html\"]}"
```

  A `200` or `202` means the engines accepted the batch.

## Manual steps outside the repository

- Google Search Console: confirm the property and submit `https://keyguard-pro.xyz/sitemap.xml`.
- Bing Webmaster Tools: add the site (importing from Search Console is fastest), submit the sitemap, and confirm the IndexNow key is accepted.
- Google AdSense: publish the GDPR message for the EEA/UK/CH and the US state message in Privacy & messaging, confirm `ads.txt` reads `google.com, pub-5783852883880667, DIRECT, f08c47fec0942fa0`, then review the Policy Center after the first crawl.

## Third-party material

The passphrase generator uses the Electronic Frontier Foundation's 7,776-word list, licensed CC BY 3.0 US. The breach check queries the Pwned Passwords service run by Have I Been Pwned.
