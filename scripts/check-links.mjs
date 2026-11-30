// Fails the build when the "(en)" marks on a translated page stop being true.
//
// A link on a Spanish page that points at English content says so in three
// places: hreflang="en", the title, and a visible "(en)" in its text. Those
// marks are written by hand, so the locale registry has to be checked against
// them on every build:
//
//   - a link that leaves Spanish for a page with no Spanish version must carry
//     hreflang="en" and "(en)" in its text
//   - a link that carries them must point at a page that is still untranslated;
//     once pages/es/<page> exists, point the link there and drop the mark
//
// The check reads dist/, because that is what the partials and the composer
// actually produced. The language switcher is exempt: it declares the other
// language with lang="…" and exists to leave the page on purpose, unlike a link
// in the copy that claims to be English content.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { defaultLocale, linkFor, loadSite, pageFor, pagesDir } from "./pages.mjs";

const distDir = path.resolve(pagesDir, "..", "dist");
const anchor = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
const external = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

const attribute = (attrs, name) => {
  const match = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i").exec(attrs);
  return match ? match[1] : null;
};

const textOf = (html) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&larr;|&rarr;|&amp;|&quot;|&#39;|&nbsp;/g, (entity) => ({ "&larr;": "←", "&rarr;": "→", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&nbsp;": " " })[entity])
    .replace(/\s+/g, " ")
    .trim();

async function htmlFiles(dir, prefix = "") {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const relative = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await htmlFiles(path.join(dir, entry.name), relative)));
    } else if (entry.name.endsWith(".html")) {
      files.push(relative);
    }
  }
  return files.sort();
}

// Which page, in which locale, an href points at. Anything that is not a site
// path is left alone: mail, other origins, in-page anchors.
function targetOf(href, file, site) {
  if (!href || external.test(href)) return null;

  const clean = href.split("#")[0].split("?")[0];
  if (clean === "") return null;

  const absolute = clean.startsWith("/") ? clean : path.posix.join("/", path.posix.dirname(file), clean);
  let url = path.posix.normalize(absolute);
  if (url.endsWith("/")) url += "index.html";

  for (const locale of site.locales.values()) {
    if (locale.code === defaultLocale) continue;
    if (url.startsWith(locale.path)) return { locale, pagePath: url.slice(locale.path.length) };
  }

  return { locale: site.locales.get(defaultLocale), pagePath: url.slice(1) };
}

const site = await loadSite();
const english = site.locales.get(defaultLocale);
const marker = `(${english.code})`;
const files = (await htmlFiles(distDir)).filter((file) => pageFor(file, site.locales).locale.code !== defaultLocale);

const problems = [];

for (const file of files) {
  const page = pageFor(file, site.locales);
  const html = await readFile(path.join(distDir, file), "utf8");

  for (const match of html.matchAll(anchor)) {
    const [, attrs, inner] = match;
    const href = attribute(attrs, "href");
    const target = targetOf(href, file, site);
    if (!target) continue;

    const hreflang = attribute(attrs, "hreflang");
    const text = textOf(inner);
    const labelled = text.includes(marker);
    const marked = hreflang === english.htmlLang && labelled;
    const line = html.slice(0, match.index).split("\n").length;
    const where = `dist/${file}:${line}`;
    const label = `<a href="${href}">${text.slice(0, 60)}</a>`;

    if (target.locale.code === page.locale.code) {
      if (hreflang === english.htmlLang || labelled) {
        problems.push(`${where}: ${label} stays in ${page.locale.name} but is marked as ${english.name}`);
      }
      continue;
    }

    // The switcher declares the target's language and is meant to change it.
    if (hreflang === target.locale.htmlLang && attribute(attrs, "lang") === target.locale.htmlLang) continue;

    const sourcePath = `pages/${page.locale.path.replace(/\//g, "")}/${target.pagePath}`;
    const translated = site.pages.get(page.locale.code)?.has(target.pagePath);

    if (translated) {
      problems.push(
        `${where}: ${label} ${
          marked ? `is marked as ${english.name}` : `points at the ${target.locale.name} copy`
        }, but ${sourcePath} exists: link to ${linkFor(page.locale, target.pagePath)} and drop the ${marker} mark`
      );
    } else if (!marked) {
      problems.push(
        `${where}: ${label} leaves ${page.locale.name} for ${target.locale.name} without the mark: add hreflang="${english.htmlLang}" and ${marker} to its text`
      );
    }
  }
}

if (problems.length > 0) {
  throw new Error(
    `scripts/check-links.mjs: ${problems.length} cross-language link${problems.length === 1 ? "" : "s"} out of date\n  ${problems.join("\n  ")}`
  );
}

console.log(`links: ${files.length} translated pages, every mark leaving or staying in them matches src/locales/`);
