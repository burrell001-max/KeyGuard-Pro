// Generates dist/sitemap.xml from what the build actually produces: every page
// in pages/, in every locale from src/locales/, plus the React home page.
// Adding a page needs no sitemap edit; adding a new kind of page needs a rule.
import { execFileSync } from "node:child_process";
import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { defaultLocale, linkFor, loadSite, orderedLocales, pagesDir, siteOrigin } from "./pages.mjs";

const root = path.resolve(pagesDir, "..");
const outFile = path.join(root, "dist", "sitemap.xml");

// Never listed: the error page, the /privacy redirect and the Search Console file.
const excluded = new Set(["404.html", "privacy.html", "googled689e5fb78af45db.html"]);

// Crawl hints by page type. A translated page keeps the priority of the page it
// translates, because it is the same content for a different audience.
const rules = [
  { test: /^index\.html$/, priority: "1.0", changefreq: "weekly" },
  { test: /^(?:passphrase-generator|breach-check)\.html$/, priority: "0.9", changefreq: "monthly" },
  { test: /^guides\.html$/, priority: "0.8", changefreq: "weekly" },
  { test: /^faq\.html$/, priority: "0.7", changefreq: "monthly" },
  { test: /^guides\/[a-z0-9-]+\.html$/, priority: "0.7", changefreq: "monthly" },
  { test: /^about\.html$/, priority: "0.6", changefreq: "monthly" },
  { test: /^contact\.html$/, priority: "0.5", changefreq: "monthly" },
  { test: /^(?:privacy-policy|cookies|terms)\.html$/, priority: "0.3", changefreq: "yearly" },
];

const exists = (file) => access(file).then(() => true, () => false);

function ruleFor(pagePath) {
  const rule = rules.find((candidate) => candidate.test.test(pagePath));
  if (!rule) {
    throw new Error(`scripts/build-sitemap.mjs: no rule for "${pagePath}"; add one to rules[]`);
  }
  return rule;
}

// The date of the last commit that touched the source. A shallow clone cannot
// answer this: its boundary commit has no parent, so every path looks touched by
// it and every page would carry the deploy date. A guessed date is worse than no
// date, so <lastmod> is left out rather than invented.
function lastModified(source) {
  const git = (args) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

  try {
    if (git(["rev-parse", "--is-shallow-repository"]) === "true") return null;
    const date = git(["log", "-1", "--format=%cs", "--", source]);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) return date;
  } catch {
    // git missing or not a repository.
  }
  return null;
}

const urlFor = (locale, pagePath) =>
  `${siteOrigin}${linkFor(locale, pagePath === "index.html" ? "" : pagePath)}`;

const site = await loadSite();

// The home page is the Vite entry at the repository root, not a file in pages/.
if (await exists(path.join(root, "index.html"))) {
  site.pages.get(defaultLocale).add("index.html");
}

const entries = [];

for (const locale of orderedLocales(site.locales)) {
  const dir = locale.code === defaultLocale ? "" : `${locale.code}/`;
  const pagePaths = [...site.pages.get(locale.code)].sort((a, b) =>
    a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)
  );

  for (const pagePath of pagePaths) {
    if (excluded.has(pagePath)) continue;

    entries.push({
      locale,
      pagePath,
      url: urlFor(locale, pagePath),
      source: (await exists(path.join(pagesDir, dir, pagePath))) ? `pages/${dir}${pagePath}` : pagePath,
      rule: ruleFor(pagePath),
      alternates: orderedLocales(site.locales).filter((other) => site.pages.get(other.code)?.has(pagePath)),
    });
  }
}

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
];

for (const entry of entries) {
  const lastmod = lastModified(entry.source);
  const open = `  <url><loc>${entry.url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>${entry.rule.changefreq}</changefreq><priority>${entry.rule.priority}</priority>`;

  if (entry.alternates.length < 2) {
    lines.push(`${open}</url>`);
    continue;
  }

  lines.push(open);
  for (const locale of entry.alternates) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="${locale.htmlLang}" href="${urlFor(locale, entry.pagePath)}"/>`);
  }
  const fallback = site.locales.get(defaultLocale);
  if (entry.alternates.some((locale) => locale.code === fallback.code)) {
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(fallback, entry.pagePath)}"/>`);
  }
  lines.push("  </url>");
}
lines.push("</urlset>");

await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, `${lines.join("\n")}\n`);

console.log(`sitemap: wrote ${entries.length} URLs for ${site.locales.size} locales to dist/sitemap.xml`);
