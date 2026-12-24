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
  {
    dir: "nl",
    lang: "nl",
    title: "Sterke wachtwoordgenerator, gratis | KeyGuard Pro",
    description:
      "Gratis wachtwoordgenerator met sterktecheck: maak sterke wachtwoorden en meet hun entropie direct in je browser, zonder iets op te slaan.",
    social:
      "Sterke wachtwoorden en wachtwoordzinnen direct maken en hun sterkte live checken. Alles draait in je browser, niets wordt opgeslagen.",
    structured:
      "Gratis wachtwoordgenerator met sterktecheck in realtime die sterke, veilige wachtwoorden volledig in je browser maakt.",
    fallback: `    <div id="root">
      <main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#0f172a;">
        <nav aria-label="Hoofdnavigatie" style="display:flex;gap:16px;flex-wrap:wrap;font-size:.9rem;margin-bottom:16px;">
          <a href="/nl/">Generator</a>
          <a href="/nl/breach-check.html">Datalek-check</a>
          <a href="/nl/guides.html">Gidsen</a>
          <a href="/nl/faq.html">Veelgestelde vragen</a>
          <a href="/nl/about.html">Over ons</a>
          <a href="/nl/contact.html">Contact</a>
          <a href="/nl/privacy-policy.html">Privacy</a>
          <a href="/nl/terms.html">Voorwaarden</a>
        </nav>
        <select aria-label="Taal" onchange="location.href=this.value" style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;"></select>
        <header>
          <h1>KeyGuard Pro: willekeurige wachtwoordgenerator en sterktecheck</h1>
          <p>Genereer sterke wachtwoorden in je browser en controleer in realtime de entropie van de wachtwoorden die je al gebruikt. Alles draait op je apparaat: noch gegenereerde noch gecontroleerde wachtwoorden worden naar een server gestuurd.</p>
        </header>

        <section>
          <h2>Wat je met deze gratis wachtwoordgenerator kunt doen</h2>
          <p>Dit zijn de vier dingen waarvoor de pagina dient – en geen ervan stuurt iets van je apparaat weg.</p>
          <ul>
            <li><strong>Genereer sterke, willekeurige wachtwoorden</strong> in de lengte die je kiest, met hoofdletters, kleine letters, cijfers en symbolen.</li>
            <li><strong>Controleer de sterkte in realtime</strong> met de ingebouwde check en zie een entropieschatting terwijl je typt.</li>
            <li><strong>Blijf privé.</strong> Alle verwerking gebeurt op je apparaat met de cryptografische toevalsgenerator van de browser.</li>
            <li><strong>Gebruik alles gratis</strong>, zonder account en zonder registratie.</li>
          </ul>
        </section>

        <section>
          <h2>Hoe je een sterk wachtwoord maakt</h2>
          <p>De sterkte van een wachtwoord hangt vooral af van de lengte en van hoe onvoorspelbaar het is. Langere wachtwoorden zijn exponentieel moeilijker te raden, en willekeurig gegenereerde wachtwoorden vermijden de patronen waar aanvallers naar zoeken.</p>
          <ul>
            <li>Gebruik minstens 14 tot 16 tekens voor belangrijke accounts.</li>
            <li>Combineer hoofdletters, kleine letters, cijfers en symbolen.</li>
            <li>Vermijd namen, geboortedata, toetsenbordpatronen en gangbare woorden.</li>
            <li>Gebruik voor elk account een ander wachtwoord.</li>
            <li>Bewaar wachtwoorden in een betrouwbare wachtwoordmanager in plaats van ze te hergebruiken.</li>
            <li>Zet tweestapsverificatie aan waar die wordt aangeboden.</li>
          </ul>
        </section>

        <section>
          <h2>Veelgestelde vragen</h2>

          <h3>Is KeyGuard Pro veilig?</h3>
          <p>Ja. Wachtwoorden worden volledig in je browser gegenereerd en beoordeeld. KeyGuard Pro verstuurt en bewaart niets van wat je invoert of genereert. De enige uitzondering is de optionele pagina met de <a href="/nl/breach-check.html">datalek-check</a>: die stuurt alleen de eerste vijf tekens van een eenrichtingshash naar de dienst Have I Been Pwned en vergelijkt het resultaat op je apparaat.</p>

          <h3>Is deze wachtwoordgenerator echt willekeurig?</h3>
          <p>Ja. KeyGuard Pro gebruikt de cryptografische toevalsgenerator van de browser (window.crypto.getRandomValues), dezelfde bron die browsers voor hun beveiligingsfuncties gebruiken, in plaats van een voorspelbare aanroep van Math.random().</p>

          <h3>Wat is de entropie van een wachtwoord?</h3>
          <p>Entropie meet hoe onvoorspelbaar een wachtwoord is, uitgedrukt in bits. Hoe meer bits entropie het heeft, hoe meer pogingen een aanvaller nodig heeft om het te kraken.</p>

          <h3>Hoe lang moet mijn wachtwoord zijn?</h3>
          <p>Voor de meeste accounts zijn 14 willekeurige tekens of meer een goede basis. Gebruik nog langere wachtwoorden voor e-mail, bankieren en het masterwachtwoord van je wachtwoordmanager.</p>
        </section>

        <section>
          <h2>Hoe de sterkte van een wachtwoord wordt gemeten</h2>
          <p>KeyGuard Pro schat de sterkte als entropie in bits. Bij een wachtwoord van willekeurig gekozen tekens is de entropie de lengte maal de logaritme met grondtal 2 van de grootte van de tekenset. Elk extra bit verdubbelt het aantal pogingen dat een aanvaller nodig heeft. De tabel laat zien hoe snel lengte en variatie oplopen.</p>
          <table style="border-collapse:collapse;width:100%;font-size:.95rem;">
            <thead>
              <tr><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Wachtwoord</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Entropie</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Gemiddelde tijd om het te raden</th></tr>
            </thead>
            <tbody>
              <tr><td style="padding:6px;">Pincode van 8 cijfers</td><td style="padding:6px;">26,6 bits</td><td style="padding:6px;">Minder dan een seconde</td></tr>
              <tr><td style="padding:6px;">4 willekeurige woordenboekwoorden</td><td style="padding:6px;">51,7 bits</td><td style="padding:6px;">Ongeveer 2 dagen</td></tr>
              <tr><td style="padding:6px;">12 willekeurige kleine letters</td><td style="padding:6px;">56,4 bits</td><td style="padding:6px;">Ongeveer 55 dagen</td></tr>
              <tr><td style="padding:6px;">12 willekeurige letters en cijfers</td><td style="padding:6px;">71,5 bits</td><td style="padding:6px;">Ongeveer 5.000 jaar</td></tr>
              <tr><td style="padding:6px;">6 willekeurige woordenboekwoorden</td><td style="padding:6px;">77,5 bits</td><td style="padding:6px;">Ongeveer 350.000 jaar</td></tr>
              <tr><td style="padding:6px;">16 willekeurige tekens, alle soorten</td><td style="padding:6px;">104,9 bits</td><td style="padding:6px;">Tientallen biljoenen jaren</td></tr>
            </tbody>
          </table>
          <p style="font-size:.9rem;">
            De tijden zijn een illustratie, geen voorspelling. Ze gaan uit van een aanvaller die een gestolen wachtwoorddatabase met snelle hashing heeft buitgemaakt en tien miljard pogingen per seconde haalt, en nemen de helft van alle mogelijke combinaties als gemiddelde. Goed gebouwde sites gebruiken trage hashing, wat echte aanvallen veel langzamer maakt, en door mensen gekozen wachtwoorden zijn duidelijk zwakker dan willekeurige van dezelfde lengte.
          </p>
        </section>

        <section>
          <h2>Willekeurige wachtwoorden of wachtwoordzinnen</h2>
          <p>Een willekeurige tekenreeks als <em>vK9#mQ2!xT7p</em> stopt veel entropie in weinig tekens, maar is lastig te typen en te onthouden. Een wachtwoordzin van meerdere willekeurig gekozen woorden is langer, maar makkelijker te onthouden. Zes woorden die willekeurig uit een lijst van 7.776 zijn gekozen, halen ongeveer 77 bits en daarmee ongeveer een wachtwoord van 12 willekeurige letters en cijfers.</p>
          <p>Beslissend is dat de keuze willekeurig is. Een zelfbedachte zin, een liedregel of een citaat volgt patronen die aanvallers als eerste proberen, en is veel zwakker dan de lengte doet vermoeden.</p>
        </section>

        <section>
          <h2>Hoe aanvallers wachtwoorden raden</h2>
          <ul>
            <li><strong>Credential stuffing:</strong> een wachtwoord dat op één site lekte, wordt op veel sites geprobeerd. Daarom heeft elk account een eigen wachtwoord nodig.</li>
            <li><strong>Woordenboek- en regelgebaseerde aanvallen:</strong> gangbare woorden met voorspelbare aanpassingen zoals "P@ssw0rd" of een "1!" erachter worden doorgeprobeerd.</li>
            <li><strong>Brute force:</strong> alle combinaties worden getest. Alleen lange, willekeurige wachtwoorden houden dat vol.</li>
            <li><strong>Phishing:</strong> je wordt verleid een wachtwoord op een nagemaakte pagina te typen. Geen wachtwoord voorkomt dat, maar tweestapsverificatie en passkeys helpen.</li>
          </ul>
        </section>

        <section>
          <h2>Wat KeyGuard Pro niet doet</h2>
          <p>KeyGuard Pro bewaart, synchroniseert en onthoudt je wachtwoorden niet, dus je moet elk gegenereerd wachtwoord zelf veiligstellen, het liefst in een wachtwoordmanager. De sterktebeoordeling is een schatting op basis van lengte en tekenvariatie; ze kan niet weten of een zelfgekozen wachtwoord in een datalek is opgedoken. Biedt een site passkeys aan, dan zijn die meestal veiliger dan welk wachtwoord ook.</p>
        </section>

        <section>
          <h2>Waar je verder kunt lezen</h2>
          <p>De <a href="/nl/guides.html">gidsen over wachtwoordveiligheid</a> leggen entropie, wachtwoordzinnen, wachtwoordmanagers, tweestapsverificatie en wat je na een datalek moet doen uit. Probeer de <a href="/nl/passphrase-generator.html">wachtwoordzin-generator</a> als je een wachtwoord nodig hebt dat je moet onthouden, of de <a href="/nl/breach-check.html">datalek-check</a> voor een wachtwoord dat je al gebruikt.</p>
        </section>

        <noscript>
          <p><strong>KeyGuard Pro heeft JavaScript nodig</strong> om wachtwoorden te genereren en hun sterkte te controleren. Zet het aan in je browser en herlaad de pagina.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/nl/passphrase-generator.html">Wachtwoordzin-generator</a> &middot;
          <a href="/nl/breach-check.html">Datalek-check</a> &middot;
          <a href="/nl/guides.html">Gidsen</a> &middot;
          <a href="/nl/faq.html">Veelgestelde vragen</a> &middot;
          <a href="/nl/about.html">Over ons</a> &middot;
          <a href="/nl/contact.html">Contact</a> &middot;
          <a href="/nl/privacy-policy.html">Privacy</a> &middot;
          <a href="/nl/cookies.html">Cookies</a> &middot;
          <a href="/nl/terms.html">Voorwaarden</a>
          <div style="margin-top:8px;">&copy; 2026 KeyGuard Pro &middot; Gemaakt door Kent Williams</div>
        </footer>
      </main>
    </div>`,
  },
  {
    dir: "fr",
    lang: "fr",
    title: "Générateur de mot de passe fort, gratuit | KeyGuard Pro",
    description:
      "Générateur de mots de passe aléatoires et analyseur de force gratuits : créez des mots de passe solides et mesurez leur entropie dans votre navigateur.",
    social:
      "Générez des mots de passe et des phrases secrètes solides et vérifiez leur force en direct. Tout se passe dans votre navigateur, rien n'est enregistré.",
    structured:
      "Générateur de mots de passe aléatoires et analyseur de force en temps réel qui crée des mots de passe solides et sûrs entièrement dans votre navigateur.",
    fallback: `    <div id="root">
      <main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#0f172a;">
        <nav aria-label="Navigation principale" style="display:flex;gap:16px;flex-wrap:wrap;font-size:.9rem;margin-bottom:16px;">
          <a href="/fr/">Générateur</a>
          <a href="/fr/breach-check.html">Vérification de fuite</a>
          <a href="/fr/guides.html">Guides</a>
          <a href="/fr/faq.html">Questions fréquentes</a>
          <a href="/fr/about.html">À propos</a>
          <a href="/fr/contact.html">Contact</a>
          <a href="/fr/privacy-policy.html">Confidentialité</a>
          <a href="/fr/terms.html">Conditions</a>
        </nav>
        <select aria-label="Langue" onchange="location.href=this.value" style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;"></select>
        <header>
          <h1>KeyGuard Pro : générateur de mots de passe aléatoires et analyseur de force</h1>
          <p>Générez des mots de passe solides dans votre navigateur et vérifiez en temps réel l'entropie de ceux que vous utilisez déjà. Tout s'exécute sur votre appareil : ni les mots de passe générés ni ceux que vous vérifiez ne sont envoyés à un serveur.</p>
        </header>

        <section>
          <h2>Ce que vous pouvez faire avec ce générateur gratuit</h2>
          <p>Voici les quatre choses à quoi sert cette page, et aucune d'elles n'envoie quoi que ce soit hors de votre appareil.</p>
          <ul>
            <li><strong>Générez des mots de passe solides et aléatoires</strong> avec la longueur que vous choisissez, majuscules, minuscules, chiffres et symboles.</li>
            <li><strong>Vérifiez la force en temps réel</strong> avec l'analyseur intégré et voyez une estimation de l'entropie pendant que vous tapez.</li>
            <li><strong>Restez privé.</strong> Tout le traitement a lieu sur votre appareil avec le générateur de nombres aléatoires cryptographiques du navigateur.</li>
            <li><strong>Utilisez tout gratuitement</strong>, sans compte ni inscription.</li>
          </ul>
        </section>

        <section>
          <h2>Comment créer un mot de passe solide</h2>
          <p>La force d'un mot de passe dépend surtout de sa longueur et de son imprévisibilité. Les mots de passe plus longs sont exponentiellement plus difficiles à deviner, et ceux générés au hasard évitent les schémas que recherchent les attaquants.</p>
          <ul>
            <li>Utilisez au moins 14 à 16 caractères pour les comptes importants.</li>
            <li>Combinez majuscules, minuscules, chiffres et symboles.</li>
            <li>Évitez les noms, les dates de naissance, les suites de touches et les mots courants.</li>
            <li>Utilisez un mot de passe différent pour chaque compte.</li>
            <li>Conservez les mots de passe dans un gestionnaire de confiance plutôt que de les réutiliser.</li>
            <li>Activez la double authentification partout où elle est proposée.</li>
          </ul>
        </section>

        <section>
          <h2>Questions fréquentes</h2>

          <h3>KeyGuard Pro est-il sûr ?</h3>
          <p>Oui. Les mots de passe sont générés et analysés entièrement dans votre navigateur. KeyGuard Pro ne transmet et ne conserve rien de ce que vous saisissez ou générez. La seule exception est la page facultative de <a href="/fr/breach-check.html">vérification de fuite</a> : elle envoie seulement les cinq premiers caractères d'une empreinte à sens unique au service Have I Been Pwned et compare le résultat sur votre appareil.</p>

          <h3>Ce générateur est-il vraiment aléatoire ?</h3>
          <p>Oui. KeyGuard Pro utilise le générateur de nombres aléatoires cryptographiques du navigateur (window.crypto.getRandomValues), la même source que les navigateurs emploient pour leurs fonctions de sécurité, au lieu d'un appel prévisible à Math.random().</p>

          <h3>Qu'est-ce que l'entropie d'un mot de passe ?</h3>
          <p>L'entropie mesure l'imprévisibilité d'un mot de passe, exprimée en bits. Plus un mot de passe a de bits d'entropie, plus un attaquant a besoin d'essais pour le casser.</p>

          <h3>Quelle longueur doit avoir mon mot de passe ?</h3>
          <p>Pour la plupart des comptes, 14 caractères aléatoires ou plus constituent une bonne base. Utilisez des mots de passe encore plus longs pour le courriel, la banque et le mot de passe principal du gestionnaire de mots de passe.</p>
        </section>

        <section>
          <h2>Comment la force d'un mot de passe est mesurée</h2>
          <p>KeyGuard Pro estime la force sous forme d'entropie, en bits. Pour un mot de passe composé de caractères choisis au hasard, l'entropie est la longueur multipliée par le logarithme en base 2 de la taille de l'ensemble de caractères. Chaque bit supplémentaire double le nombre d'essais nécessaires à un attaquant. Le tableau montre à quelle vitesse la longueur et la variété s'accumulent.</p>
          <table style="border-collapse:collapse;width:100%;font-size:.95rem;">
            <thead>
              <tr><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Mot de passe</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Entropie</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Temps moyen pour le deviner</th></tr>
            </thead>
            <tbody>
              <tr><td style="padding:6px;">Code PIN de 8 chiffres</td><td style="padding:6px;">26,6 bits</td><td style="padding:6px;">Moins d'une seconde</td></tr>
              <tr><td style="padding:6px;">4 mots de dictionnaire aléatoires</td><td style="padding:6px;">51,7 bits</td><td style="padding:6px;">Environ 2 jours</td></tr>
              <tr><td style="padding:6px;">12 minuscules aléatoires</td><td style="padding:6px;">56,4 bits</td><td style="padding:6px;">Environ 55 jours</td></tr>
              <tr><td style="padding:6px;">12 lettres et chiffres aléatoires</td><td style="padding:6px;">71,5 bits</td><td style="padding:6px;">Environ 5 000 ans</td></tr>
              <tr><td style="padding:6px;">6 mots de dictionnaire aléatoires</td><td style="padding:6px;">77,5 bits</td><td style="padding:6px;">Environ 350 000 ans</td></tr>
              <tr><td style="padding:6px;">16 caractères aléatoires, tous types</td><td style="padding:6px;">104,9 bits</td><td style="padding:6px;">Des dizaines de milliers de milliards d'années</td></tr>
            </tbody>
          </table>
          <p style="font-size:.9rem;">
            Les durées sont une illustration, pas une prévision. Elles supposent un attaquant qui a dérobé une base de mots de passe hachés rapidement et peut tester dix milliards d'essais par seconde, et prennent la moitié des combinaisons possibles comme moyenne. Les sites bien conçus utilisent un hachage lent, ce qui rend les attaques réelles bien plus lentes, et les mots de passe choisis par des humains sont nettement plus faibles que des mots de passe aléatoires de même longueur.
          </p>
        </section>

        <section>
          <h2>Mots de passe aléatoires ou phrases secrètes</h2>
          <p>Une chaîne aléatoire comme <em>vK9#mQ2!xT7p</em> concentre beaucoup d'entropie dans peu de caractères, mais elle est difficile à taper et à retenir. Une phrase secrète faite de plusieurs mots choisis au hasard est plus longue mais plus facile à mémoriser. Six mots tirés au hasard d'une liste de 7 776 atteignent environ 77 bits, comparables à un mot de passe de 12 caractères aléatoires mêlant lettres et chiffres.</p>
          <p>L'essentiel est que le choix soit aléatoire. Une phrase inventée par vous, les paroles d'une chanson ou une citation suivent des schémas que les attaquants essaient d'abord, et sont bien plus faibles que leur longueur ne le suggère.</p>
        </section>

        <section>
          <h2>Comment les attaquants devinent les mots de passe</h2>
          <ul>
            <li><strong>Bourrage d'identifiants :</strong> essayer sur de nombreux sites un mot de passe divulgué sur un seul. C'est pourquoi chaque compte a besoin de son propre mot de passe.</li>
            <li><strong>Attaques par dictionnaire et par règles :</strong> essayer des mots courants avec des modifications prévisibles comme « P@ssw0rd » ou un « 1! » à la fin.</li>
            <li><strong>Force brute :</strong> essayer toutes les combinaisons. Seuls les mots de passe longs et aléatoires y résistent.</li>
            <li><strong>Hameçonnage :</strong> vous amener à taper un mot de passe sur une fausse page. Aucun mot de passe ne l'empêche, mais la double authentification et les clés d'accès aident.</li>
          </ul>
        </section>

        <section>
          <h2>Ce que KeyGuard Pro ne fait pas</h2>
          <p>KeyGuard Pro ne conserve, ne synchronise et ne mémorise pas vos mots de passe : vous devez donc conserver vous-même chaque mot de passe généré, de préférence dans un gestionnaire de mots de passe. La note de force est une estimation fondée sur la longueur et la variété des caractères ; elle ne peut pas savoir si un mot de passe que vous avez choisi est apparu dans une fuite de données. Si un site propose des clés d'accès, elles sont généralement plus sûres que n'importe quel mot de passe.</p>
        </section>

        <section>
          <h2>Où en lire davantage</h2>
          <p>Les <a href="/fr/guides.html">guides de sécurité des mots de passe</a> expliquent l'entropie, les phrases secrètes, les gestionnaires de mots de passe, la double authentification et ce qu'il faut faire après une fuite de données. Essayez le <a href="/fr/passphrase-generator.html">générateur de phrases secrètes</a> si vous avez besoin d'un mot de passe que vous devez retenir, ou la <a href="/fr/breach-check.html">vérification de fuite</a> pour un mot de passe que vous utilisez déjà.</p>
        </section>

        <noscript>
          <p><strong>KeyGuard Pro a besoin de JavaScript</strong> pour générer des mots de passe et vérifier leur force. Activez-le dans votre navigateur et rechargez la page.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/fr/passphrase-generator.html">Générateur de phrases secrètes</a> &middot;
          <a href="/fr/breach-check.html">Vérification de fuite</a> &middot;
          <a href="/fr/guides.html">Guides</a> &middot;
          <a href="/fr/faq.html">Questions fréquentes</a> &middot;
          <a href="/fr/about.html">À propos</a> &middot;
          <a href="/fr/contact.html">Contact</a> &middot;
          <a href="/fr/privacy-policy.html">Confidentialité</a> &middot;
          <a href="/fr/cookies.html">Cookies</a> &middot;
          <a href="/fr/terms.html">Conditions</a>
          <div style="margin-top:8px;">&copy; 2026 KeyGuard Pro &middot; Créé par Kent Williams</div>
        </footer>
      </main>
    </div>`,
  },
  {
    dir: "pt",
    lang: "pt",
    title: "Gerador de senhas fortes grátis | KeyGuard Pro",
    description:
      "Gerador de senhas aleatórias e análise de força gratuitos: crie senhas fortes e meça a entropia no seu navegador, sem guardar nada.",
    social:
      "Gere senhas e frases secretas fortes e confira a força em tempo real. Tudo acontece no seu navegador, nada é guardado.",
    structured:
      "Gerador de senhas aleatórias e analisador de força em tempo real que cria senhas fortes e seguras inteiramente no seu navegador.",
    fallback: `    <div id="root">
      <main style="max-width:760px;margin:0 auto;padding:24px 16px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;color:#0f172a;">
        <nav aria-label="Navegação principal" style="display:flex;gap:16px;flex-wrap:wrap;font-size:.9rem;margin-bottom:16px;">
          <a href="/pt/">Gerador</a>
          <a href="/pt/breach-check.html">Verificação de vazamento</a>
          <a href="/pt/guides.html">Guias</a>
          <a href="/pt/faq.html">Perguntas frequentes</a>
          <a href="/pt/about.html">Sobre</a>
          <a href="/pt/contact.html">Contato</a>
          <a href="/pt/privacy-policy.html">Privacidade</a>
          <a href="/pt/terms.html">Termos</a>
        </nav>
        <select aria-label="Idioma" onchange="location.href=this.value" style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;"></select>
        <header>
          <h1>KeyGuard Pro: gerador de senhas aleatórias e análise de força</h1>
          <p>Gere senhas fortes no seu navegador e veja em tempo real a entropia das que você já usa. Tudo roda no seu aparelho: nem as senhas geradas nem as que você analisa são enviadas a um servidor.</p>
        </header>

        <section>
          <h2>O que você pode fazer com este gerador gratuito</h2>
          <p>Estas são as quatro coisas para que esta página serve, e nenhuma delas envia algo para fora do seu aparelho.</p>
          <ul>
            <li><strong>Gere senhas fortes e aleatórias</strong> com o comprimento que escolher, maiúsculas, minúsculas, números e símbolos.</li>
            <li><strong>Confira a força em tempo real</strong> com o analisador integrado e veja uma estimativa da entropia enquanto digita.</li>
            <li><strong>Fique privado.</strong> Todo o processamento acontece no seu aparelho com o gerador de números aleatórios criptográficos do navegador.</li>
            <li><strong>Use de graça</strong>, sem conta e sem cadastro.</li>
          </ul>
        </section>

        <section>
          <h2>Como criar uma senha forte</h2>
          <p>A força de uma senha depende sobretudo do comprimento e da imprevisibilidade. Senhas mais longas são exponencialmente mais difíceis de adivinhar, e as geradas ao acaso evitam os padrões que os atacantes procuram.</p>
          <ul>
            <li>Use pelo menos 14 a 16 caracteres nas contas importantes.</li>
            <li>Combine maiúsculas, minúsculas, números e símbolos.</li>
            <li>Evite nomes, datas de nascimento, sequências de teclas e palavras comuns.</li>
            <li>Use uma senha diferente para cada conta.</li>
            <li>Guarde as senhas em um gerenciador confiável em vez de reutilizá-las.</li>
            <li>Ative a autenticação em dois fatores onde ela for oferecida.</li>
          </ul>
        </section>

        <section>
          <h2>Perguntas frequentes</h2>

          <h3>O KeyGuard Pro é seguro?</h3>
          <p>Sim. As senhas são geradas e analisadas inteiramente no seu navegador. O KeyGuard Pro não transmite nem guarda nada do que você digita ou gera. A única exceção é a página opcional de <a href="/pt/breach-check.html">verificação de vazamento</a>: ela envia apenas os cinco primeiros caracteres de um hash de mão única ao serviço Have I Been Pwned e compara o resultado no seu aparelho.</p>

          <h3>Este gerador é realmente aleatório?</h3>
          <p>Sim. O KeyGuard Pro usa o gerador de números aleatórios criptográficos do navegador (window.crypto.getRandomValues), a mesma fonte que os navegadores usam para seus recursos de segurança, em vez de uma chamada previsível a Math.random().</p>

          <h3>O que é a entropia de uma senha?</h3>
          <p>A entropia mede a imprevisibilidade de uma senha, em bits. Quanto mais bits de entropia, mais tentativas um atacante precisa para quebrá-la.</p>

          <h3>Qual deve ser o comprimento da minha senha?</h3>
          <p>Para a maioria das contas, 14 caracteres aleatórios ou mais são uma boa base. Use senhas ainda mais longas para e-mail, banco e a senha principal de um gerenciador de senhas.</p>
        </section>

        <section>
          <h2>Como a força de uma senha é medida</h2>
          <p>O KeyGuard Pro estima a força como entropia, em bits. Para uma senha feita de caracteres escolhidos ao acaso, a entropia é o comprimento multiplicado pelo logaritmo na base 2 do tamanho do conjunto de caracteres. Cada bit extra dobra o número de tentativas de que um atacante precisa. A tabela mostra a rapidez com que comprimento e variedade se acumulam.</p>
          <table style="border-collapse:collapse;width:100%;font-size:.95rem;">
            <thead>
              <tr><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Senha</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Entropia</th><th align="left" style="border-bottom:1px solid #94a3b8;padding:6px;">Tempo médio para adivinhar</th></tr>
            </thead>
            <tbody>
              <tr><td style="padding:6px;">PIN de 8 dígitos</td><td style="padding:6px;">26,6 bits</td><td style="padding:6px;">Menos de um segundo</td></tr>
              <tr><td style="padding:6px;">4 palavras de dicionário aleatórias</td><td style="padding:6px;">51,7 bits</td><td style="padding:6px;">Cerca de 2 dias</td></tr>
              <tr><td style="padding:6px;">12 minúsculas aleatórias</td><td style="padding:6px;">56,4 bits</td><td style="padding:6px;">Cerca de 55 dias</td></tr>
              <tr><td style="padding:6px;">12 letras e números aleatórios</td><td style="padding:6px;">71,5 bits</td><td style="padding:6px;">Cerca de 5.000 anos</td></tr>
              <tr><td style="padding:6px;">6 palavras de dicionário aleatórias</td><td style="padding:6px;">77,5 bits</td><td style="padding:6px;">Cerca de 350.000 anos</td></tr>
              <tr><td style="padding:6px;">16 caracteres aleatórios, todos os tipos</td><td style="padding:6px;">104,9 bits</td><td style="padding:6px;">Dezenas de trilhões de anos</td></tr>
            </tbody>
          </table>
          <p style="font-size:.9rem;">
            Os tempos são uma ilustração, não uma previsão. Eles supõem um atacante que roubou um banco de senhas com hash rápido e consegue testar dez bilhões de tentativas por segundo, e usam metade das combinações possíveis como média. Sites bem projetados usam hash lento, o que torna os ataques reais bem mais lentos, e senhas escolhidas por pessoas são muito mais fracas que senhas aleatórias do mesmo comprimento.
          </p>
        </section>

        <section>
          <h2>Senhas aleatórias ou frases secretas</h2>
          <p>Uma sequência aleatória como <em>vK9#mQ2!xT7p</em> concentra muita entropia em poucos caracteres, mas é difícil de digitar e de lembrar. Uma frase secreta feita de várias palavras escolhidas ao acaso é mais longa, mas mais fácil de memorizar. Seis palavras sorteadas de uma lista de 7.776 chegam a cerca de 77 bits, comparáveis a uma senha de 12 caracteres aleatórios misturando letras e números.</p>
          <p>O essencial é que a escolha seja aleatória. Uma frase inventada por você, a letra de uma música ou uma citação seguem padrões que os atacantes tentam primeiro e são bem mais fracas do que o comprimento sugere.</p>
        </section>

        <section>
          <h2>Como os atacantes adivinham senhas</h2>
          <ul>
            <li><strong>Preenchimento de credenciais:</strong> tentar em muitos sites uma senha vazada em um só. É por isso que cada conta precisa da sua própria senha.</li>
            <li><strong>Ataques de dicionário e de regras:</strong> testar palavras comuns com mudanças previsíveis como “P@ssw0rd” ou um “1!” no fim.</li>
            <li><strong>Força bruta:</strong> tentar todas as combinações. Só senhas longas e aleatórias resistem.</li>
            <li><strong>Phishing:</strong> levar você a digitar uma senha em uma página falsa. Nenhuma senha impede isso, mas a autenticação em dois fatores e as chaves de acesso ajudam.</li>
          </ul>
        </section>

        <section>
          <h2>O que o KeyGuard Pro não faz</h2>
          <p>O KeyGuard Pro não guarda, sincroniza nem memoriza suas senhas: portanto, você precisa conservar cada senha gerada, de preferência em um gerenciador de senhas. A nota de força é uma estimativa baseada no comprimento e na variedade de caracteres; ela não consegue saber se uma senha que você escolheu apareceu em um vazamento de dados. Se um site oferece chaves de acesso, elas costumam ser mais seguras que qualquer senha.</p>
        </section>

        <section>
          <h2>Onde ler mais</h2>
          <p>Os <a href="/pt/guides.html">guias de segurança de senhas</a> explicam entropia, frases secretas, gerenciadores de senhas, autenticação em dois fatores e o que fazer depois de um vazamento de dados. Experimente o <a href="/pt/passphrase-generator.html">gerador de frases secretas</a> se precisar de uma senha que você tenha de lembrar, ou a <a href="/pt/breach-check.html">verificação de vazamento</a> para uma senha que você já usa.</p>
        </section>

        <noscript>
          <p><strong>O KeyGuard Pro precisa de JavaScript</strong> para gerar senhas e conferir a força delas. Ative o JavaScript no seu navegador e recarregue a página.</p>
        </noscript>
        <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #cbd5e1;font-size:.9rem;">
          <a href="/pt/passphrase-generator.html">Gerador de frases secretas</a> &middot;
          <a href="/pt/breach-check.html">Verificação de vazamento</a> &middot;
          <a href="/pt/guides.html">Guias</a> &middot;
          <a href="/pt/faq.html">Perguntas frequentes</a> &middot;
          <a href="/pt/about.html">Sobre</a> &middot;
          <a href="/pt/contact.html">Contato</a> &middot;
          <a href="/pt/privacy-policy.html">Privacidade</a> &middot;
          <a href="/pt/cookies.html">Cookies</a> &middot;
          <a href="/pt/terms.html">Termos</a>
          <div style="margin-top:8px;">&copy; 2026 KeyGuard Pro &middot; Criado por Kent Williams</div>
        </footer>
      </main>
    </div>`,
  },
];

const englishHome = await readFile(path.join(outDir, "index.html"), "utf8");

// The no-JS language select is generated from the locale files and the homes
// that actually exist, so adding a language never leaves the fallback menus on
// an old list of options.
function fallbackLanguageSelect(selectedCode) {
  // Default first, then by path: the same order as the menu on every page.
  const entries = [site.locales.get("en"), ...homes.map((home) => site.locales.get(home.lang))].sort(
    (a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)),
  );

  const options = entries
    .map((locale) => {
      const selected = locale.code === selectedCode ? " selected" : "";
      return `<option value="${locale.path}?lang=${locale.code}" lang="${locale.htmlLang}"${selected}>${locale.name}</option>`;
    })
    .join("\n          ");

  return (
    `<select aria-label="${site.locales.get(selectedCode).languageLabel}" onchange="location.href=this.value" ` +
    `style="margin-bottom:16px;padding:3px 6px;border-radius:8px;border:1px solid #cbd5e1;">\n          ${options}\n        </select>`
  );
}

for (const home of homes) {
  const locale = site.locales.get(home.lang);
  if (!locale) throw new Error(`build-pages: no src/locales/${home.lang}.json for /${home.dir}/`);

  const swaps = [
    ['<html lang="en">', `<html lang="${locale.htmlLang}" dir="${locale.dir}">`],
    ["<title>KeyGuard Pro: Free Browser Password Generator, Passphrase &amp; Breach Checker</title>", `<title>${home.title}</title>`],
    ['<meta property="og:title" content="KeyGuard Pro: Free Browser Password Generator, Passphrase &amp; Breach Checker" />', `<meta property="og:title" content="${home.title}" />`],
    ['<meta name="twitter:title" content="KeyGuard Pro: Free Browser Password Generator, Passphrase &amp; Breach Checker" />', `<meta name="twitter:title" content="${home.title}" />`],
    [
      'content="KeyGuard Pro gives everyday users, developers, journalists, and professionals free browser-based security tools: a random password generator, passphrase generator, strength checker, and breach check tool. Everything runs locally in your browser."',
      `content="${home.description}"`,
    ],
    [
      'content="KeyGuard Pro gives everyday users, developers, journalists, and professionals free browser-based security tools: a random password generator, passphrase generator, strength checker, and breach check tool. Everything runs locally in your browser."',
      `content="${home.social}"`,
    ],
    ['<link rel="canonical" href="https://keyguard-pro.xyz/" />', `<link rel="canonical" href="https://keyguard-pro.xyz/${home.dir}/" />`],
    ['<meta property="og:url" content="https://keyguard-pro.xyz/" />', `<meta property="og:url" content="https://keyguard-pro.xyz/${home.dir}/" />`],
    ['"url": "https://keyguard-pro.xyz"', `"url": "https://keyguard-pro.xyz/${home.dir}/"`],
    ['"@type": "WebApplication",', `"@type": "WebApplication",\n      "inLanguage": "${locale.htmlLang}",`],
    [
      '"description": "Free client-side web tools and guides, including a password generator, passphrase generator, strength checker, and breach check tool, designed to help everyday users, journalists, developers, and professionals create and manage secure passwords safely in their browser."',
      `"description": "${home.structured}"`,
    ],
  ];

  let html = englishHome;
  for (const [from, to] of swaps) html = html.split(from).join(to);

  // The fallback's own select is replaced wholesale, so each language only
  // writes its page content and the option list stays in step with homes[].
  const fallback = home.fallback.replace(/<select[^>]*>[\s\S]*?<\/select>/, fallbackLanguageSelect(home.lang));
  if (fallback === home.fallback) {
    throw new Error(`build-pages: no language <select> in the fallback for /${home.dir}/`);
  }

  const withFallback = html.replace(/<div id="root">[\s\S]*?\r?\n    <\/div>/, fallback);
  if (withFallback === html) {
    throw new Error(`build-pages: could not replace the #root fallback for /${home.dir}/`);
  }

  await mkdir(path.join(outDir, home.dir), { recursive: true });
  await writeFile(path.join(outDir, home.dir, "index.html"), withFallback);
  console.log(`pages: wrote ${home.dir}/index.html (${locale.htmlLang})`);
}
