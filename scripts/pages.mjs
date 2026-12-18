// Single source for the markup every static page repeats (site nav, footer),
// plus the small i18n layer that sits on top of it.
//
// Partial files live in src/partials/<name>.html and may be translated per
// locale in src/partials/<locale>/<name>.html. A page uses one by putting this
// on a line of its own, at the indentation the partial should be placed:
//
//   <!-- @include site-nav -->
//   <!-- @include site-nav class="crumb" -->
//
// A page under pages/<locale>/ automatically uses that locale's partials and
// falls back to the English ones it does not have yet.
//
// A partial may use three tokens:
//   {{attrs}}            the include's attribute, with a leading space ("" when absent)
//   {{languageMenu}}    the language dropdown, identical on every page
//   {{menuLabel}}       the translated name of the mobile menu button
//
// Partials are stored with LF endings and rewritten to match each page's own
// line endings, so composing a page never changes bytes the partial did not
// replace.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const pagesDir = path.join(root, "pages");
export const partialsDir = path.join(root, "src", "partials");
export const localesDir = path.join(root, "src", "locales");
export const defaultLocale = "en";

// Absolute origin for the hreflang alternates, which must be fully qualified.
export const siteOrigin = "https://keyguard-pro.xyz";

// Shared by every static page. On desktop the wrappers in the nav partial
// disappear (display:contents), so the inline row and the language select look
// exactly as before. Below 768px the nav becomes a menu button with a drawer:
// its links and the language picker get 44px touch targets. The same select
// styles also cover the language picker on the 404 pages.
const mobileNavCss = `<style>
.lang-select{width:auto;margin-left:8px;background:#ffffff;color:#0f172a;border:1px solid #64748b;border-radius:8px;padding:3px 6px;font:inherit;font-size:.85rem;max-width:6.5em;vertical-align:middle}
.kg-nav-top,.kg-nav-menu,.kg-lang-field{display:contents}
.kg-nav-toggle,.kg-lang-label,.lang-select-mobile{display:none}
@media (max-width:767px){
  .kg-nav-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid #cbd5e1}
  .kg-nav-home{display:inline-flex;align-items:center;min-height:44px;margin-right:0;font-size:1rem;font-weight:600;text-decoration:none;color:#0f172a}
  .lang-select-mobile{display:block;flex:none;margin-left:auto;width:auto;max-width:6.5em;min-height:44px;padding:6px 8px;font:inherit;font-size:16px;line-height:1.2;color:#0f172a;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;box-sizing:border-box}
  .kg-nav-toggle{display:inline-flex;flex:none;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:44px;height:44px;padding:0;border:1px solid #cbd5e1;border-radius:10px;background:#ffffff;color:#0f172a;cursor:pointer}
  .kg-nav-toggle span{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;transition:transform .15s ease,opacity .15s ease}
  .kg-nav-toggle[aria-expanded="true"] span:nth-child(1){transform:translateY(6px) rotate(45deg)}
  .kg-nav-toggle[aria-expanded="true"] span:nth-child(2){opacity:0}
  .kg-nav-toggle[aria-expanded="true"] span:nth-child(3){transform:translateY(-6px) rotate(-45deg)}
  .kg-nav-menu{display:none;flex-direction:column;gap:2px;padding-top:8px}
  .kg-nav-menu.is-open{display:flex}
  .kg-nav-menu a{display:flex;align-items:center;min-height:44px;margin-right:0;padding:8px 10px;font-size:1rem;border-radius:8px;text-decoration:none}
  .kg-nav-menu a:hover,.kg-nav-menu a:focus-visible{background:#f1f5f9}
  .kg-lang-field{display:block;margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0}
  .kg-lang-label{display:block;margin-bottom:4px;font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#475569}
  .lang-select{display:block;width:100%;max-width:none;min-height:44px;margin:0;padding:8px 10px;font-size:16px;border-radius:10px;box-sizing:border-box}
}
@media (max-width:399px){.lang-select-mobile{max-width:6.2em}}
@media (max-width:359px){.lang-select-mobile{max-width:5.2em}}
</style>`;

const mobileNavScript = `<script>(function(){var toggles=document.querySelectorAll(".kg-nav-toggle");for(var i=0;i<toggles.length;i++){(function(btn){var menu=document.getElementById(btn.getAttribute("aria-controls"));if(!menu)return;btn.addEventListener("click",function(){var open=btn.getAttribute("aria-expanded")==="true";btn.setAttribute("aria-expanded",open?"false":"true");menu.classList.toggle("is-open",!open);});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&btn.getAttribute("aria-expanded")==="true"){btn.setAttribute("aria-expanded","false");menu.classList.remove("is-open");btn.focus();}});})(toggles[i]);}})();</script>`;

const includeLine = /^([ \t]*)<!--\s*@include\s+([a-z0-9][a-z0-9-]*)(?:\s+(class="[^"\r\n]*"))?\s*-->/;

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function loadLocales() {
  const names = (await readdir(localesDir)).filter((name) => name.endsWith(".json"));
  const locales = new Map();

  for (const name of names) {
    const locale = JSON.parse(await readFile(path.join(localesDir, name), "utf8"));
    const code = name.slice(0, -".json".length);

    if (locale.code !== code) {
      throw new Error(`src/locales/${name}: code "${locale.code}" must match the file name`);
    }
    for (const field of ["htmlLang", "dir", "path", "name", "languageLabel", "menuLabel", "notTranslated"]) {
      if (typeof locale[field] !== "string" || locale[field] === "") {
        throw new Error(`src/locales/${name}: missing "${field}"`);
      }
    }
    if (!/^\/(?:[a-z0-9-]+\/)?$/.test(locale.path)) {
      throw new Error(`src/locales/${name}: path must be "/" or end with a slash, e.g. "/es/"`);
    }
    if (locale.dir !== "ltr" && locale.dir !== "rtl") {
      throw new Error(`src/locales/${name}: dir must be "ltr" or "rtl"`);
    }
    if (locale[locale.code] || locales.has(code)) throw new Error(`src/locales/${name}: duplicate code`);

    locales.set(code, locale);
  }

  if (!locales.has(defaultLocale)) {
    throw new Error(`src/locales/${defaultLocale}.json is required`);
  }
  if (locales.get(defaultLocale).path !== "/") {
    throw new Error(`the default locale (${defaultLocale}) must sit at "/"`);
  }

  return locales;
}

// Default locale first (it is the x-default), then alphabetically by path.
export function orderedLocales(locales) {
  return [...locales.values()].sort((a, b) => {
    if (a.path === b.path) return 0;
    if (a.path === "/") return -1;
    if (b.path === "/") return 1;
    return a.path.localeCompare(b.path);
  });
}

// "es/about.html" -> { locale: es, pagePath: "about.html" }; anything else is English.
export function pageFor(file, locales) {
  const normalized = file.split(path.sep).join("/");

  for (const locale of locales.values()) {
    if (locale.code === defaultLocale) continue;
    const dir = locale.path.replace(/\//g, "");
    if (dir && normalized.startsWith(`${dir}/`)) {
      return { locale, pagePath: normalized.slice(dir.length + 1) };
    }
  }

  return { locale: locales.get(defaultLocale), pagePath: normalized };
}

export const linkFor = (locale, pagePath) => `${locale.path}${pagePath}`;

async function htmlFiles(dir, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await htmlFiles(path.join(dir, entry.name), relative)));
    } else if (entry.name.endsWith(".html")) {
      files.push(relative);
    }
  }

  return files.sort();
}

// Which pages exist in which locale, so the switcher and hreflang only ever
// point at pages that are actually built.
export async function loadSite() {
  const locales = await loadLocales();
  const pages = new Map([...locales.keys()].map((code) => [code, new Set()]));

  for (const file of await htmlFiles(pagesDir)) {
    const { locale, pagePath } = pageFor(file, locales);
    pages.get(locale.code).add(pagePath);
  }

  return { locales, pages };
}

async function loadPartialsFrom(dir, prefix = "", partials = new Map()) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      await loadPartialsFrom(path.join(dir, entry.name), relative, partials);
    } else if (entry.name.endsWith(".html")) {
      partials.set(relative.slice(0, -".html".length), await readFile(path.join(dir, entry.name), "utf8"));
    }
  }

  return partials;
}

export async function loadPartials() {
  return loadPartialsFrom(partialsDir);
}

function resolvePartial(name, locale, partials, where) {
  if (locale && locale.code !== defaultLocale) {
    const translated = partials.get(`${locale.code}/${name}`);
    if (translated) return translated;
  }

  const partial = partials.get(name);
  if (!partial) throw new Error(`${where} includes unknown partial "${name}"`);
  return partial;
}

// The language dropdown, rendered into the nav of every page.
//
// Two rules that used to fight each other: every page needs the control, and
// every option must land on a page that exists. So a locale is listed whenever
// it has any page at all, and its option points at this page when that page is
// translated, otherwise at the nearest page the locale does have: the guides
// index for a guide, the home for anything else. The menu is never empty and no
// option is a dead end.
function languageTarget(locale, pagePath, site) {
  const pages = site.pages.get(locale.code);
  if (!pages) return null;

  if (pages.has(pagePath)) return pagePath;
  if (pagePath.startsWith("guides/") && pages.has("guides.html")) return "guides.html";
  if (pages.has("index.html")) return "index.html";

  return null;
}

function languageOptions(page, site) {
  const options = [];

  for (const locale of orderedLocales(site.locales)) {
    const target = languageTarget(locale, page.pagePath, site);
    if (!target) continue;

    const current = locale.code === page.locale.code;
    const lang = `lang="${escapeHtml(locale.htmlLang)}"`;

    options.push(
      `<option value="${linkFor(locale, target)}?lang=${locale.code}" ${lang}${current ? " selected" : ""}>${escapeHtml(locale.name)}</option>`
    );
  }

  return options;
}

function languageMenu(page, site) {
  const options = languageOptions(page, site);
  if (options.length === 0) return "";

  return `<span class="kg-lang-field"><span class="kg-lang-label" aria-hidden="true">${escapeHtml(page.locale.languageLabel)}</span><select class="lang-select" aria-label="${escapeHtml(page.locale.languageLabel)}" onchange="location.href=this.value">${options.join("")}</select></span>`;
}

// Compact picker in the mobile header, next to the menu button, so the language
// choice stays visible without opening the menu.
function languageMenuCompact(page, site) {
  const options = languageOptions(page, site);
  if (options.length === 0) return "";

  return `<select class="lang-select-mobile" aria-label="${escapeHtml(page.locale.languageLabel)}" onchange="location.href=this.value">${options.join("")}</select>`;
}

// Reciprocal <link rel="alternate"> for every locale that has this page.
function alternates(page, site, newline) {
  const available = orderedLocales(site.locales).filter((locale) =>
    site.pages.get(locale.code)?.has(page.pagePath)
  );
  if (available.length < 2) return "";

  const lines = available.map(
    (locale) =>
      `<link rel="alternate" hreflang="${locale.htmlLang}" href="${siteOrigin}${linkFor(locale, page.pagePath)}">`
  );

  const fallback = site.locales.get(defaultLocale);
  if (fallback) {
    lines.push(`<link rel="alternate" hreflang="x-default" href="${siteOrigin}${linkFor(fallback, page.pagePath)}">`);
  }

  return `${lines.join(newline)}${newline}`;
}

// ?lang=<code> on any page sends the visitor to the version of it that language
// has, using the same destination the switcher would pick, so a shared link
// never lands on a translation that does not exist yet. The current language
// keeps the parameter rather than redirecting, so a switch always leaves the
// chosen code in the address bar.
function languageEntry(page, site, newline) {
  const map = {};
  for (const locale of orderedLocales(site.locales)) {
    const target = languageTarget(locale, page.pagePath, site);
    if (target) map[locale.code] = linkFor(locale, target);
  }

  if (Object.keys(map).length < 2) return "";

  const script =
    `<script>(function(){try{var m=/[?&]lang=([a-z]{2}(?:-[a-z]{2})?)/i.exec(location.search);if(!m)return;` +
    `var code=m[1].toLowerCase(),map=${JSON.stringify(map)},mine=${JSON.stringify(page.locale.code)};` +
    `if(!map[code]||code===mine)return;location.replace(map[code]+"?lang="+code);}catch(e){}})();</script>`;

  return `${script}${newline}`;
}

// <html lang> and dir are taken from src/locales/<code>.json rather than from
// each page, so a right-to-left language only has to declare "rtl" in its
// locale file and every page it owns follows.
function localizeRoot(html, locale) {
  const match = /<html\b([^>]*)>/i.exec(html);
  if (!match) return html;

  const rest = match[1].replace(/\s*lang="[^"]*"/i, "").replace(/\s*dir="[^"]*"/i, "");
  return html.replace(match[0], `<html lang="${locale.htmlLang}" dir="${locale.dir}"${rest}>`);
}

export function compose(html, partials, file = "(page)", site = { locales: new Map(), pages: new Map() }) {
  const newline = html.includes("\r\n") ? "\r\n" : "\n";
  const page = site.locales.size > 0 ? pageFor(file, site.locales) : null;

  let source = html;
  if (page) {
    source = localizeRoot(source, page.locale);
    const block = `${alternates(page, site, newline)}${languageEntry(page, site, newline)}`;
    if (block) source = source.replace("</head>", `${block}</head>`);
  }

  const menu = page ? languageMenu(page, site) : "";
  const menuCompact = page ? languageMenuCompact(page, site) : "";
  const out = [];

  for (const [index, line] of source.split(/\r?\n/).entries()) {
    const match = includeLine.exec(line);
    if (!match) {
      out.push(line);
      continue;
    }

    const [, indent, name, attrs = ""] = match;
    const where = `${file}:${index + 1}`;
    const partial = resolvePartial(name, page?.locale, partials, where);

    if (line.slice(match[0].length).trim() !== "") {
      throw new Error(`${where} has text after the @include ${name} marker`);
    }
    if (attrs && !partial.includes("{{attrs}}")) {
      throw new Error(`${where} passes ${attrs} but ${name} has no {{attrs}} slot`);
    }

    const body = partial
      .replace(/\{\{languageMenu\}\}/g, menu)
      .replace(/\{\{languageMenuCompact\}\}/g, menuCompact)
      .replace(/\{\{menuLabel\}\}/g, page ? escapeHtml(page.locale.menuLabel) : "")
      .replace("{{attrs}}", attrs ? ` ${attrs}` : "")
      .replace(/\r\n/g, "\n")
      .replace(/\n+$/, "")
      .split("\n")
      .map((partialLine) => (partialLine.length > 0 ? indent + partialLine : partialLine))
      .join(newline);

    out.push(body);
  }

  // Pages without a nav include, such as 404.html, can carry the token too.
  const composed = out
    .join(newline)
    .replace(/\{\{languageMenu\}\}/g, menu)
    .replace(/\{\{languageMenuCompact\}\}/g, menuCompact)
    .replace(/\{\{menuLabel\}\}/g, page ? escapeHtml(page.locale.menuLabel) : "");

  if (!page) return composed;
  return composed
    .replace("</head>", `${mobileNavCss}${newline}</head>`)
    .replace("</body>", `${mobileNavScript}${newline}</body>`);
}

// Serves pages/ during `vite dev`, which otherwise only serves public/.
// Pages that need no partials are composed too, so dev and build never differ.
export function pagesPlugin() {
  return {
    name: "keyguard-pages",
    apply: "serve",
    configureServer(server) {
      server.watcher.add(partialsDir);
      server.watcher.add(localesDir);
      server.watcher.on("change", (file) => {
        if (file.startsWith(partialsDir) || file.startsWith(localesDir)) {
          server.ws.send({ type: "full-reload" });
        }
      });

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();

        const url = (req.url || "").split(/[?#]/)[0];
        if (!url.endsWith(".html")) return next();

        const target = path.resolve(pagesDir, "." + decodeURIComponent(url));
        if (target !== pagesDir && !target.startsWith(pagesDir + path.sep)) return next();

        let source;
        try {
          source = await readFile(target, "utf8");
        } catch {
          return next();
        }

        const [partials, site] = await Promise.all([loadPartials(), loadSite()]);

        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.end(compose(source, partials, url.replace(/^\//, ""), site));
      });
    },
  };
}
