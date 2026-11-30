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

// --- Translated homes ------------------------------------------------------
// The React app is one bundle; the document around it carries the language.
// Each translated home is built from the English entry, so the app, its asset
// paths and its behaviour stay identical and only the head and the no-JS
// fallback change. This is what gives the switcher a real destination on the
// home page instead of leaving it with a single option.
const homes = [
  {
    dir: "es",
    lang: "es",
    title: "Generador de contraseñas seguras gratis | KeyGuard Pro",
    description:
      "Generador de contraseñas aleatorias y comprobador de fortaleza gratuitos. Crea contraseñas seguras y comprueba la entropía en tiempo real. Funciona en tu navegador y no guarda nada.",
    social:
      "Generador de contraseñas fuertes y comprobador de fortaleza. Crea contraseñas aleatorias y seguras al instante. 100% en tu navegador, sin guardar datos.",
    structured:
      "Generador de contraseñas aleatorias y comprobador de fortaleza en tiempo real que crea contraseñas seguras por completo en tu navegador.",
    fallback: `    <div id="root">
      <main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#0f172a;">
        <nav aria-label="Principal" style="display:flex;gap:16px;flex-wrap:wrap;font-size:.9rem;margin-bottom:16px;">
          <a href="/es/">Generador</a>
          <a href="/es/breach-check.html">Comprobación de filtraciones</a>
          <a href="/es/guides.html">Guías</a>
          <a href="/es/faq.html">Preguntas frecuentes</a>
          <a href="/es/about.html">Acerca de</a>
          <a href="/es/contact.html">Contacto</a>
          <a href="/es/privacy-policy.html">Privacidad</a>
          <a href="/es/terms.html">Términos</a>
        </nav>
        <select aria-label="Idioma" onchange="location.href=this.value" style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;">
          <option value="/" lang="en">English</option>
          <option value="/es/" lang="es" selected>Español</option>
        </select>
        <header>
          <h1>KeyGuard Pro: generador de contraseñas aleatorias y comprobador de fortaleza</h1>
          <p>Genera contraseñas fuertes en tu navegador y comprueba en tiempo real la entropía de las que ya usas. Todo se ejecuta en tu dispositivo: ni las contraseñas que generas ni las que compruebas se envían a ningún servidor.</p>
        </header>
        <noscript>
          <p><strong>KeyGuard Pro necesita JavaScript</strong> para generar contraseñas y comprobar su fortaleza. Actívalo en tu navegador y recarga la página.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/es/breach-check.html">Comprobación de filtraciones</a> &middot;
          <a href="/es/cookies.html">Cookies</a> &middot;
          <a href="/es/guides.html">Guías</a>
          <div style="margin-top:8px;">&copy; 2026 KeyGuard Pro &middot; Creado por Kent Williams</div>
        </footer>
      </main>
    </div>`,
  },
];

const englishHome = await readFile(path.join(outDir, "index.html"), "utf8");

for (const home of homes) {
  const swaps = [
    ['<html lang="en">', `<html lang="${home.lang}">`],
    ["<title>Free Strong Password Generator &amp; Checker | KeyGuard Pro</title>", `<title>${home.title}</title>`],
    ['<meta property="og:title" content="Free Strong Password Generator &amp; Checker | KeyGuard Pro" />', `<meta property="og:title" content="${home.title}" />`],
    ['<meta name="twitter:title" content="Free Strong Password Generator &amp; Checker | KeyGuard Pro" />', `<meta name="twitter:title" content="${home.title}" />`],
    [
      'content="Free random password generator and strength checker. Create strong, secure passwords and check entropy in real time. Runs in your browser, nothing stored."',
      `content="${home.description}"`,
    ],
    [
      'content="Free strong password generator and password strength checker. Create random, secure passwords instantly. 100% client-side. No data stored."',
      `content="${home.social}"`,
    ],
    ['<link rel="canonical" href="https://keyguard-pro.xyz/" />', `<link rel="canonical" href="https://keyguard-pro.xyz/${home.dir}/" />`],
    ['<meta property="og:url" content="https://keyguard-pro.xyz/" />', `<meta property="og:url" content="https://keyguard-pro.xyz/${home.dir}/" />`],
    ['"url": "https://keyguard-pro.xyz/"', `"url": "https://keyguard-pro.xyz/${home.dir}/"`],
    ['"@type": "WebApplication",', `"@type": "WebApplication",\n      "inLanguage": "${home.lang}",`],
    [
      '"description": "Free random password generator and real-time password strength checker that creates strong, secure passwords entirely in your browser."',
      `"description": "${home.structured}"`,
    ],
  ];

  let html = englishHome;
  for (const [from, to] of swaps) html = html.split(from).join(to);

  const withFallback = html.replace(/<div id="root">[\s\S]*?\r?\n    <\/div>/, home.fallback);
  if (withFallback === html) {
    throw new Error(`build-pages: could not replace the #root fallback for /${home.dir}/`);
  }

  await mkdir(path.join(outDir, home.dir), { recursive: true });
  await writeFile(path.join(outDir, home.dir, "index.html"), withFallback);
  console.log(`pages: wrote ${home.dir}/index.html (${home.lang})`);
}
