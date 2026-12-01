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
          <option value="/?lang=en" lang="en">English</option>
          <option value="/es/?lang=es" lang="es" selected>Español</option>
          <option value="/de/?lang=de" lang="de">Deutsch</option>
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
  {
    dir: "de",
    lang: "de",
    htmlDir: "ltr",
    title: "Starker Passwortgenerator, kostenlos | KeyGuard Pro",
    description:
      "Kostenloser Zufallsgenerator für Passwörter mit Stärkeprüfung: Erstelle starke Passwörter und miss ihre Entropie live im Browser, ohne Speichern.",
    social:
      "Starke Passwörter und Passphrasen sofort erzeugen und ihre Stärke live prüfen. Alles läuft im Browser, nichts wird gespeichert.",
    structured:
      "Kostenloser Zufallsgenerator für Passwörter mit Echtzeit-Stärkeprüfung, der starke, sichere Passwörter vollständig in deinem Browser erstellt.",
    fallback: `    <div id="root">
      <main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#0f172a;">
        <nav aria-label="Hauptnavigation" style="display:flex;gap:16px;flex-wrap:wrap;font-size:.9rem;margin-bottom:16px;">
          <a href="/de/">Generator</a>
          <a href="/de/breach-check.html">Leck-Prüfung</a>
          <a href="/de/guides.html">Ratgeber</a>
          <a href="/de/faq.html">Häufige Fragen</a>
          <a href="/de/about.html">Über uns</a>
          <a href="/de/contact.html">Kontakt</a>
          <a href="/de/privacy-policy.html">Datenschutz</a>
          <a href="/de/terms.html">AGB</a>
        </nav>
        <select aria-label="Sprache" onchange="location.href=this.value" style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;">
          <option value="/?lang=en" lang="en">English</option>
          <option value="/es/?lang=es" lang="es">Español</option>
          <option value="/de/?lang=de" lang="de" selected>Deutsch</option>
        </select>
        <header>
          <h1>KeyGuard Pro: Zufallsgenerator für Passwörter und Stärkeprüfung</h1>
          <p>Erzeuge starke Passwörter in deinem Browser und prüfe in Echtzeit die Entropie derer, die du schon nutzt. Alles läuft auf deinem Gerät: Weder erzeugte noch geprüfte Passwörter werden an einen Server gesendet.</p>
        </header>

        <section>
          <h2>Was du mit diesem kostenlosen Passwortgenerator machen kannst</h2>
          <p>Das sind die vier Dinge, für die die Seite da ist – und keines davon sendet etwas von deinem Gerät weg.</p>
          <ul>
            <li><strong>Erzeuge starke, zufällige Passwörter</strong> in der Länge, die du wählst, mit Großbuchstaben, Kleinbuchstaben, Zahlen und Symbolen.</li>
            <li><strong>Prüfe die Stärke in Echtzeit</strong> mit der eingebauten Prüfung und sieh eine Entropieschätzung, während du tippst.</li>
            <li><strong>Bleib privat.</strong> Die gesamte Verarbeitung findet auf deinem Gerät mit dem kryptografischen Zufallsgenerator des Browsers statt.</li>
            <li><strong>Nutze alles kostenlos</strong>, ohne Konto und ohne Registrierung.</li>
          </ul>
        </section>

        <section>
          <h2>Wie du ein starkes Passwort erstellst</h2>
          <p>Die Stärke eines Passworts hängt vor allem von seiner Länge und davon ab, wie unvorhersehbar es ist. Längere Passwörter sind exponentiell schwerer zu erraten, und zufällig erzeugte vermeiden die Muster, nach denen Angreifer suchen.</p>
          <ul>
            <li>Nutze mindestens 14 bis 16 Zeichen für wichtige Konten.</li>
            <li>Kombiniere Großbuchstaben, Kleinbuchstaben, Zahlen und Symbole.</li>
            <li>Meide Namen, Geburtsdaten, Tastaturmuster und gängige Wörter.</li>
            <li>Verwende für jedes Konto ein anderes Passwort.</li>
            <li>Bewahre Passwörter in einem vertrauenswürdigen Passwortmanager auf, statt sie wiederzuverwenden.</li>
            <li>Aktiviere die Zwei-Faktor-Authentifizierung, wo sie angeboten wird.</li>
          </ul>
        </section>

        <section>
          <h2>Häufige Fragen</h2>

          <h3>Ist KeyGuard Pro sicher?</h3>
          <p>Ja. Passwörter werden vollständig in deinem Browser erzeugt und bewertet. KeyGuard Pro überträgt und speichert nichts von dem, was du eingibst oder erzeugst. Die einzige Ausnahme ist die optionale Seite zur <a href="/de/breach-check.html">Leck-Prüfung</a>: Sie sendet nur die ersten fünf Zeichen eines Einweg-Hashes an den Dienst Have I Been Pwned und vergleicht das Ergebnis auf deinem Gerät.</p>

          <h3>Ist dieser Passwortgenerator wirklich zufällig?</h3>
          <p>Ja. KeyGuard Pro nutzt den kryptografischen Zufallsgenerator des Browsers (window.crypto.getRandomValues), dieselbe Quelle, die Browser für ihre Sicherheitsfunktionen verwenden, statt eines vorhersehbaren Aufrufs von Math.random().</p>

          <h3>Was ist die Entropie eines Passworts?</h3>
          <p>Die Entropie misst, wie unvorhersehbar ein Passwort ist, ausgedrückt in Bit. Je mehr Bit Entropie es hat, desto mehr Versuche braucht ein Angreifer, um es zu knacken.</p>

          <h3>Wie lang sollte mein Passwort sein?</h3>
          <p>Für die meisten Konten sind 14 zufällige Zeichen oder mehr eine gute Grundlage. Nutze noch längere Passwörter für E-Mail, Banking und das Master-Passwort deines Passwortmanagers.</p>
        </section>

        <section>
          <h2>Wie die Stärke eines Passworts gemessen wird</h2>
          <p>KeyGuard Pro schätzt die Stärke als Entropie in Bit. Bei einem Passwort aus zufällig gewählten Zeichen ist die Entropie die Länge mal dem Logarithmus zur Basis 2 der Größe des Zeichenvorrats. Jedes zusätzliche Bit verdoppelt die Zahl der Versuche, die ein Angreifer braucht. Die Tabelle zeigt, wie schnell Länge und Vielfalt zusammenkommen.</p>
          <table style="border-collapse:collapse;width:100%;font-size:.95rem;">
            <thead>
              <tr><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Passwort</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Entropie</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Mittlere Zeit bis zum Erraten</th></tr>
            </thead>
            <tbody>
              <tr><td style="padding:6px;">8-stellige PIN</td><td style="padding:6px;">26,6 Bit</td><td style="padding:6px;">Weniger als eine Sekunde</td></tr>
              <tr><td style="padding:6px;">4 zufällige Wörter aus dem Wörterbuch</td><td style="padding:6px;">51,7 Bit</td><td style="padding:6px;">Etwa 2 Tage</td></tr>
              <tr><td style="padding:6px;">12 zufällige Kleinbuchstaben</td><td style="padding:6px;">56,4 Bit</td><td style="padding:6px;">Etwa 55 Tage</td></tr>
              <tr><td style="padding:6px;">12 zufällige Buchstaben und Ziffern</td><td style="padding:6px;">71,5 Bit</td><td style="padding:6px;">Etwa 5.000 Jahre</td></tr>
              <tr><td style="padding:6px;">6 zufällige Wörter aus dem Wörterbuch</td><td style="padding:6px;">77,5 Bit</td><td style="padding:6px;">Etwa 350.000 Jahre</td></tr>
              <tr><td style="padding:6px;">16 zufällige Zeichen aller Art</td><td style="padding:6px;">104,9 Bit</td><td style="padding:6px;">Zehntausende Billionen Jahre</td></tr>
            </tbody>
          </table>
          <p style="font-size:.9rem;">
            Die Zeiten sind eine Veranschaulichung, keine Vorhersage. Sie setzen einen Angreifer voraus, der eine gestohlene Passwortdatenbank mit schnellem Hashing erbeutet hat und 10 Milliarden Versuche pro Sekunde schafft, und nehmen die Hälfte aller möglichen Kombinationen als Mittelwert. Gut gebaute Seiten nutzen langsames Hashing, was echte Angriffe viel langsamer macht, und von Menschen gewählte Passwörter sind deutlich schwächer als zufällige gleicher Länge.
          </p>
        </section>

        <section>
          <h2>Zufällige Passwörter oder Passphrasen</h2>
          <p>Eine zufällige Zeichenkette wie <em>vK9#mQ2!xT7p</em> packt viel Entropie in wenige Zeichen, ist aber schwer zu tippen und zu merken. Eine Passphrase aus mehreren zufällig gewählten Wörtern ist länger, aber leichter zu behalten. Sechs zufällig aus einer Liste mit 7.776 Wörtern gewählte Wörter erreichen etwa 77 Bit und damit ungefähr ein Passwort aus 12 zufälligen Buchstaben und Ziffern.</p>
          <p>Entscheidend ist, dass die Wahl zufällig ist. Eine selbst erfundene Phrase, eine Liedzeile oder ein Zitat folgen Mustern, die Angreifer zuerst probieren, und sind viel schwächer, als ihre Länge vermuten lässt.</p>
        </section>

        <section>
          <h2>Wie Angreifer Passwörter erraten</h2>
          <ul>
            <li><strong>Credential Stuffing:</strong> Ein auf einer Seite geleaktes Passwort wird auf vielen Seiten probiert. Deshalb braucht jedes Konto sein eigenes Passwort.</li>
            <li><strong>Wörterbuch- und Regelangriffe:</strong> Gängige Wörter mit vorhersehbaren Änderungen wie „P@ssw0rd“ oder einem „1!“ am Ende werden durchprobiert.</li>
            <li><strong>Brute Force:</strong> Alle Kombinationen werden getestet. Nur lange, zufällige Passwörter halten das aus.</li>
            <li><strong>Phishing:</strong> Du wirst dazu gebracht, ein Passwort auf einer gefälschten Seite einzugeben. Kein Passwort verhindert das, aber Zwei-Faktor-Authentifizierung und Passkeys helfen.</li>
          </ul>
        </section>

        <section>
          <h2>Was KeyGuard Pro nicht tut</h2>
          <p>KeyGuard Pro speichert, synchronisiert und merkt sich deine Passwörter nicht, du musst jedes erzeugte Passwort also selbst sichern, am besten in einem Passwortmanager. Die Stärkebewertung ist eine Schätzung auf Basis von Länge und Zeichenvielfalt; sie kann nicht wissen, ob ein selbst gewähltes Passwort in einem Datenleck aufgetaucht ist. Bietet eine Seite Passkeys an, sind die meist sicherer als jedes Passwort.</p>
        </section>

        <section>
          <h2>Wo du weiterlesen kannst</h2>
          <p>Die <a href="/de/guides.html">Ratgeber zur Passwortsicherheit</a> erklären Entropie, Passphrasen, Passwortmanager, Zwei-Faktor-Authentifizierung und was nach einem Datenleck zu tun ist. Probiere den <a href="/de/passphrase-generator.html">Passphrasen-Generator</a>, wenn du ein Passwort brauchst, das du dir merken musst, oder die <a href="/de/breach-check.html">Leck-Prüfung</a> für eines, das du schon nutzt.</p>
        </section>

        <noscript>
          <p><strong>KeyGuard Pro braucht JavaScript</strong>, um Passwörter zu erzeugen und ihre Stärke zu prüfen. Aktiviere es in deinem Browser und lade die Seite neu.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/de/passphrase-generator.html">Passphrasen-Generator</a> &middot;
          <a href="/de/breach-check.html">Leck-Prüfung</a> &middot;
          <a href="/de/guides.html">Ratgeber</a> &middot;
          <a href="/de/faq.html">Häufige Fragen</a> &middot;
          <a href="/de/about.html">Über uns</a> &middot;
          <a href="/de/contact.html">Kontakt</a> &middot;
          <a href="/de/privacy-policy.html">Datenschutz</a> &middot;
          <a href="/de/cookies.html">Cookies</a> &middot;
          <a href="/de/terms.html">AGB</a>
          <div style="margin-top:8px;">&copy; 2026 KeyGuard Pro &middot; Erstellt von Kent Williams</div>
        </footer>
      </main>
    </div>`,
  },
];

const englishHome = await readFile(path.join(outDir, "index.html"), "utf8");

for (const home of homes) {
  const swaps = [
    ['<html lang="en">', `<html lang="${home.lang}"${home.htmlDir ? ` dir="${home.htmlDir}"` : ""}>`],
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
