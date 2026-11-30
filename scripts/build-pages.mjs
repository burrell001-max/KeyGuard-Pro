// Runs after `vite build`: composes pages/ into dist/, keeping each file's
// path so /about.html and /guides/master-password-guide.html stay where they
// are. public/ still supplies everything Vite copies verbatim (images,
// robots.txt, sitemap.xml, verification files).
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { compose, loadPartials, loadSite, pagesDir } from "./pages.mjs";

const outDir = path.resolve(pagesDir, "..", "dist");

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

const partials = await loadPartials();
const site = await loadSite();
const files = await htmlFiles(pagesDir);

for (const relative of files) {
  const source = await readFile(path.join(pagesDir, relative), "utf8");
  const target = path.join(outDir, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, compose(source, partials, relative, site));
}

console.log(`pages: wrote ${files.length} files to dist/ across ${site.locales.size} locales`);
