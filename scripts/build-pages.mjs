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
      "Generador de contraseñas aleatorias y comprobador de fortaleza gratis. Crea contraseñas seguras y mide su entropía en tu navegador, sin guardar nada.",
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

        <section>
          <h2>Qué puedes hacer con este generador de contraseñas gratuito</h2>
          <p>Estas son las cuatro cosas para las que sirve la página, y ninguna de ellas envía nada fuera de tu dispositivo.</p>
          <ul>
            <li><strong>Genera contraseñas fuertes y aleatorias</strong> con la longitud que elijas y mayúsculas, minúsculas, números y símbolos.</li>
            <li><strong>Comprueba la fortaleza en tiempo real</strong> con el comprobador integrado y mira una estimación de la entropía mientras escribes.</li>
            <li><strong>Mantén la privacidad.</strong> Todo el procesamiento ocurre en tu dispositivo con el generador de números aleatorios criptográfico del navegador.</li>
            <li><strong>Úsalo gratis</strong>, sin cuenta ni registro.</li>
          </ul>
        </section>

        <section>
          <h2>Cómo crear una contraseña fuerte</h2>
          <p>La fuerza de una contraseña depende sobre todo de su longitud y de lo impredecible que sea. Las contraseñas más largas son exponencialmente más difíciles de adivinar, y las generadas al azar evitan los patrones que buscan los atacantes.</p>
          <ul>
            <li>Usa al menos 14 o 16 caracteres en las cuentas importantes.</li>
            <li>Combina mayúsculas, minúsculas, números y símbolos.</li>
            <li>Evita nombres, fechas de nacimiento, patrones de teclado y palabras comunes.</li>
            <li>Usa una contraseña distinta para cada cuenta.</li>
            <li>Guarda las contraseñas en un gestor de confianza en lugar de reutilizarlas.</li>
            <li>Activa la autenticación en dos pasos siempre que se ofrezca.</li>
          </ul>
        </section>

        <section>
          <h2>Preguntas frecuentes</h2>

          <h3>¿Es seguro usar KeyGuard Pro?</h3>
          <p>Sí. Las contraseñas se generan y se analizan por completo en tu navegador. KeyGuard Pro no transmite ni guarda nada de lo que escribes o generas. La única excepción es la página opcional de <a href="/es/breach-check.html">comprobación de filtraciones</a>, que envía solo los cinco primeros caracteres de un hash unidireccional al servicio Have I Been Pwned y compara el resultado en tu dispositivo.</p>

          <h3>¿Este generador de contraseñas es realmente aleatorio?</h3>
          <p>Sí. KeyGuard Pro usa el generador de números aleatorios criptográfico del navegador (window.crypto.getRandomValues), la misma fuente que los navegadores emplean para sus funciones de seguridad, en lugar de una llamada predecible a Math.random().</p>

          <h3>¿Qué es la entropía de una contraseña?</h3>
          <p>La entropía mide lo impredecible que es una contraseña, expresada en bits. Cuantos más bits de entropía tenga, más intentos necesita un atacante para descifrarla.</p>

          <h3>¿Qué longitud debe tener mi contraseña?</h3>
          <p>Para la mayoría de las cuentas, 14 caracteres aleatorios o más son una buena base. Usa contraseñas aún más largas para el correo, la banca y la contraseña maestra del gestor de contraseñas.</p>
        </section>

        <section>
          <h2>Cómo se mide la fortaleza de una contraseña</h2>
          <p>KeyGuard Pro estima la fortaleza como entropía, en bits. En una contraseña formada por caracteres elegidos al azar, la entropía es la longitud multiplicada por el logaritmo en base 2 del tamaño del conjunto de caracteres. Cada bit adicional duplica el número de intentos que necesita un atacante. La tabla muestra lo rápido que se acumulan la longitud y la variedad.</p>
          <table style="border-collapse:collapse;width:100%;font-size:.95rem;">
            <thead>
              <tr><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Contraseña</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Entropía</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Tiempo medio para adivinarla</th></tr>
            </thead>
            <tbody>
              <tr><td style="padding:6px;">PIN de 8 dígitos</td><td style="padding:6px;">26,6 bits</td><td style="padding:6px;">Menos de un segundo</td></tr>
              <tr><td style="padding:6px;">4 palabras aleatorias del diccionario</td><td style="padding:6px;">51,7 bits</td><td style="padding:6px;">Unos 2 días</td></tr>
              <tr><td style="padding:6px;">12 letras minúsculas aleatorias</td><td style="padding:6px;">56,4 bits</td><td style="padding:6px;">Unos 55 días</td></tr>
              <tr><td style="padding:6px;">12 letras y dígitos aleatorios</td><td style="padding:6px;">71,5 bits</td><td style="padding:6px;">Unos 5.000 años</td></tr>
              <tr><td style="padding:6px;">6 palabras aleatorias del diccionario</td><td style="padding:6px;">77,5 bits</td><td style="padding:6px;">Unos 350.000 años</td></tr>
              <tr><td style="padding:6px;">16 caracteres aleatorios, todos los tipos</td><td style="padding:6px;">104,9 bits</td><td style="padding:6px;">Decenas de billones de años</td></tr>
            </tbody>
          </table>
          <p style="font-size:.9rem;">
            Los tiempos son una ilustración, no una predicción. Suponen un atacante que ha robado una base de datos de contraseñas con hash rápido y puede probar 10.000 millones de intentos por segundo, y usan la mitad de las combinaciones posibles como media. Los sitios bien diseñados usan hashing lento, lo que hace los ataques reales mucho más lentos, y las contraseñas elegidas por personas son bastante más débiles que las aleatorias de la misma longitud.
          </p>
        </section>

        <section>
          <h2>Contraseñas aleatorias frente a frases de contraseña</h2>
          <p>Una cadena aleatoria como <em>vK9#mQ2!xT7p</em> concentra mucha entropía en pocos caracteres, pero es difícil de escribir y de recordar. Una frase de contraseña formada por varias palabras elegidas al azar es más larga pero más fácil de recordar. Seis palabras escogidas al azar de una lista de 7.776 alcanzan unos 77 bits, comparables a una contraseña de 12 caracteres aleatorios de letras y dígitos.</p>
          <p>Lo importante es que la elección sea aleatoria. Una frase inventada por ti, la letra de una canción o una cita siguen patrones que los atacantes prueban primero, y son mucho más débiles de lo que su longitud sugiere.</p>
        </section>

        <section>
          <h2>Cómo adivinan las contraseñas los atacantes</h2>
          <ul>
            <li><strong>Relleno de credenciales:</strong> probar en muchos sitios una contraseña filtrada en uno. Por eso cada cuenta necesita su propia contraseña.</li>
            <li><strong>Ataques de diccionario y por reglas:</strong> probar palabras comunes con cambios previsibles como «P@ssw0rd» o un «1!» al final.</li>
            <li><strong>Fuerza bruta:</strong> probar todas las combinaciones. Solo las contraseñas largas y aleatorias resisten.</li>
            <li><strong>Phishing:</strong> engañarte para que escribas una contraseña en una página falsa. Ninguna contraseña puede evitar esto, pero la autenticación en dos pasos y las claves de acceso ayudan.</li>
          </ul>
        </section>

        <section>
          <h2>Lo que KeyGuard Pro no hace</h2>
          <p>KeyGuard Pro no guarda, sincroniza ni recuerda tus contraseñas, así que debes guardar cada contraseña generada tú mismo, preferiblemente en un gestor de contraseñas. La puntuación de fortaleza es una estimación basada en la longitud y la variedad de caracteres; no puede saber si una contraseña que has elegido ha aparecido en una filtración de datos. Si un sitio admite claves de acceso, suelen ser más seguras que cualquier contraseña.</p>
        </section>

        <section>
          <h2>Dónde leer más</h2>
          <p>Las <a href="/es/guides.html">guías de seguridad de contraseñas</a> explican la entropía, las frases de contraseña, los gestores de contraseñas, la autenticación en dos pasos y qué hacer después de una filtración de datos. Prueba el <a href="/es/passphrase-generator.html">generador de frases de contraseña</a> si necesitas una contraseña que debas recordar, o la <a href="/es/breach-check.html">comprobación de filtraciones</a> para una que ya uses.</p>
        </section>

        <noscript>
          <p><strong>KeyGuard Pro necesita JavaScript</strong> para generar contraseñas y comprobar su fortaleza. Actívalo en tu navegador y recarga la página.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/es/passphrase-generator.html">Generador de frases</a> &middot;
          <a href="/es/breach-check.html">Comprobación de filtraciones</a> &middot;
          <a href="/es/guides.html">Guías</a> &middot;
          <a href="/es/faq.html">Preguntas frecuentes</a> &middot;
          <a href="/es/about.html">Acerca de</a> &middot;
          <a href="/es/contact.html">Contacto</a> &middot;
          <a href="/es/privacy-policy.html">Privacidad</a> &middot;
          <a href="/es/cookies.html">Cookies</a> &middot;
          <a href="/es/terms.html">Términos</a>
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
