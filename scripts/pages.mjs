// Single source for the markup every static page repeats (site nav, footer).
//
// Partial files live in src/partials/<name>.html. A page uses one by putting
// this on a line of its own, at the indentation the partial should be placed:
//
//   <!-- @include site-nav -->
//   <!-- @include site-nav class="crumb" -->
//
// A partial may use {{attrs}} inside its opening tag; the include line fills
// it in with a space plus the attribute (or nothing when it has none), so
// site-nav can sit at <nav{{attrs}} aria-label="Main"> for every page. Partials are stored with LF
// endings and rewritten to match each page's own line endings, so composing a
// page never changes bytes that the partial did not replace.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const pagesDir = path.join(root, "pages");
export const partialsDir = path.join(root, "src", "partials");

const includeLine = /^([ \t]*)<!--\s*@include\s+([a-z0-9][a-z0-9-]*)(?:\s+(class="[^"\r\n]*"))?\s*-->/;

export async function loadPartials() {
  const names = (await readdir(partialsDir)).filter((name) => name.endsWith(".html"));
  const partials = new Map();
  for (const name of names) {
    partials.set(name.slice(0, -".html".length), await readFile(path.join(partialsDir, name), "utf8"));
  }
  return partials;
}

export function compose(html, partials, file = "(page)") {
  const newline = html.includes("\r\n") ? "\r\n" : "\n";
  const out = [];

  for (const [index, line] of html.split(/\r?\n/).entries()) {
    const match = includeLine.exec(line);
    if (!match) {
      out.push(line);
      continue;
    }

    const [, indent, name, attrs = ""] = match;
    const where = `${file}:${index + 1}`;
    const partial = partials.get(name);
    if (!partial) {
      throw new Error(`${where} includes unknown partial "${name}"`);
    }
    if (line.slice(match[0].length).trim() !== "") {
      throw new Error(`${where} has text after the @include ${name} marker`);
    }

    const usesAttrs = partial.includes("{{attrs}}");
    if (attrs && !usesAttrs) {
      throw new Error(`${where} passes ${attrs} but ${name} has no {{attrs}} slot`);
    }

    const body = partial
      .replace("{{attrs}}", attrs ? ` ${attrs}` : "")
      .replace(/\r\n/g, "\n")
      .replace(/\n+$/, "")
      .split("\n")
      .map((partialLine) => (partialLine.length > 0 ? indent + partialLine : partialLine))
      .join(newline);

    out.push(body);
  }

  return out.join(newline);
}

// Serves pages/ during `vite dev`, which otherwise only serves public/.
// Pages that need no partials are composed too, so dev and build never differ.
export function pagesPlugin() {
  return {
    name: "keyguard-pages",
    apply: "serve",
    configureServer(server) {
      server.watcher.add(partialsDir);
      server.watcher.on("change", (file) => {
        if (file.startsWith(partialsDir)) server.ws.send({ type: "full-reload" });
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

        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.end(compose(source, await loadPartials(), url));
      });
    },
  };
}
