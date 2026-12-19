// Generates dist/sitemap.xml from what the build actually produces: every page
// in pages/, in every locale from src/locales/, plus the React home page.
// Adding a page needs no sitemap edit; adding a new kind of page needs a rule.
import { createHash } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { defaultLocale, linkFor, loadSite, orderedLocales, pagesDir, siteOrigin } from "./pages.mjs";

const root = path.resolve(pagesDir, "..");
const outFile = path.join(root, "dist", "sitemap.xml");
const lastmodFile = path.join(root, "scripts", "sitemap-lastmod.json");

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

// <lastmod> comes from scripts/sitemap-lastmod.json: a map of content hash to
// the date that content was first built. The hash is taken from the finished
// page in dist/, so it covers the page source, its partials and its locale
// strings, with CR characters ignored so Windows and Linux builds produce the
// same hash. A stored map works in a shallow checkout,
// where git history cannot tell when a file last changed. When a page's
// content changes it gets a new hash and today's UTC date; commit the updated
// map so later builds keep that date instead of moving it forward on every
// deploy.
async function loadLastmodMap() {
  try {
    const map = JSON.parse(await readFile(lastmodFile, "utf8"));
    if (!map || typeof map !== "object" || Array.isArray(map)) {
      throw new Error("expected a JSON object of hash -> YYYY-MM-DD");
    }
    for (const [hash, date] of Object.entries(map)) {
      if (!/^[0-9a-f]{64}$/.test(hash) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(`invalid entry ${JSON.stringify(hash)}: ${JSON.stringify(date)}`);
      }
    }
    return map;
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw new Error(`scripts/sitemap-lastmod.json: ${error.message}`);
  }
}

const exists = (file) => access(file).then(() => true, () => false);

function ruleFor(pagePath) {
  const rule = rules.find((candidate) => candidate.test.test(pagePath));
  if (!rule) {
    throw new Error(`scripts/build-sitemap.mjs: no rule for "${pagePath}"; add one to rules[]`);
  }
  return rule;
}

const urlFor = (locale, pagePath) =>
  `${siteOrigin}${linkFor(locale, pagePath === "index.html" ? "" : pagePath)}`;

const site = await loadSite();

// The home page is the Vite entry at the repository root, not a file in pages/.
if (await exists(path.join(root, "index.html"))) {
  site.pages.get(defaultLocale).add("index.html");
}

// Translated homes are built from that same entry, so they are listed only once
// scripts/build-pages.mjs has actually produced one.
for (const locale of site.locales.values()) {
  if (locale.code === defaultLocale) continue;
  if (await exists(path.join(root, "dist", locale.path, "index.html"))) {
    site.pages.get(locale.code).add("index.html");
  }
}

const entries = [];

for (const locale of orderedLocales(site.locales)) {
  const pagePaths = [...site.pages.get(locale.code)].sort((a, b) =>
    a === "index.html" ? -1 : b === "index.html" ? 1 : a.localeCompare(b)
  );

  for (const pagePath of pagePaths) {
    if (excluded.has(pagePath)) continue;

    entries.push({
      locale,
      pagePath,
      url: urlFor(locale, pagePath),
      rule: ruleFor(pagePath),
      alternates: orderedLocales(site.locales).filter((other) => site.pages.get(other.code)?.has(pagePath)),
    });
  }
}

const lastmodMap = await loadLastmodMap();
const today = new Date().toISOString().slice(0, 10);
let newHashes = 0;

for (const entry of entries) {
  const built = path.join(root, "dist", entry.locale.path, entry.pagePath);
  const content = (await readFile(built, "utf8")).replace(/\r/g, "");
  const hash = createHash("sha256").update(content, "utf8").digest("hex");

  if (!lastmodMap[hash]) {
    lastmodMap[hash] = today;
    newHashes += 1;
  }
  entry.lastmod = lastmodMap[hash];
}

if (newHashes > 0) {
  const sorted = Object.fromEntries(
    Object.entries(lastmodMap).sort(([a], [b]) => a.localeCompare(b))
  );
  await writeFile(lastmodFile, `${JSON.stringify(sorted, null, 2)}\n`);
  const note = process.env.CI
    ? " Commit scripts/sitemap-lastmod.json so later builds keep these dates."
    : "";
  console.log(`sitemap: added ${newHashes} new content hash(es) to scripts/sitemap-lastmod.json.${note}`);
}

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
];

for (const entry of entries) {
  const open = `  <url><loc>${entry.url}</loc><lastmod>${entry.lastmod}</lastmod><changefreq>${entry.rule.changefreq}</changefreq><priority>${entry.rule.priority}</priority>`;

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
