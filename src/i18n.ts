import React from 'react';

export type Lang = 'en' | 'es' | 'de';

/**
 * The built page declares its own language, so the bundle reads it from the
 * document. Any language without a dictionary here falls back to English
 * rather than rendering undefined strings.
 */
export const getLang = (): Lang => {
  if (typeof document === 'undefined') return 'en';
  const code = document.documentElement.lang.toLowerCase().split('-')[0];
  return code in STRINGS ? (code as Lang) : 'en';
};

export interface Strings {
  tagline: string;
  navGenerator: string;
  navChecker: string;
  navAbout: string;
  navFaq: string;
  navContact: string;
  navPrivacy: string;
  ctaGenerate: string;
  mobilePrivacy: string;
  mobileGenerate: string;
  menuLabel: string;

  heroBadge: string;
  heroTitle1: string;
  heroTitle2: string;
  heroSub: string;
  heroStart: string;
  heroCheck: string;
  heroCrypto: string;

  tool1: string;
  genTitle: string;
  genBadge: string;
  showPassword: string;
  hidePassword: string;
  copy: string;
  copied: string;
  strengthLabel: string;
  crackTimeLine: (time: string, bits: number) => string;
  lengthLabel: string;
  chars: string;
  typesLabel: string;
  typeUpper: string;
  typeLower: string;
  typeNumbers: string;
  typeSymbols: string;
  excludeTitle: string;
  excludeDesc: string;
  generateBtn: string;
  generateHint: string;
  recent: string;

  tool2: string;
  checkTitle: string;
  checkSub: string;
  checkPlaceholder: string;
  checkAria: string;
  hide: string;
  show: string;
  estCrack: string;
  entropy: string;
  bits: string;
  variety: string;
  recommendations: string;
  emptyState: string;

  guideLabel: string;
  guideTitle: string;
  guideParas: string[];

  missionLabel: string;
  aboutTitle: string;
  aboutParas: string[];

  faqLabel: string;
  faqTitle: string;
  faq: { q: string; a: string }[];

  privacyTitle: string;
  privacyUpdated: string;
  privacyParas: string[];
  privacyAnalyticsTitle: string;
  privacyAnalyticsBody: string;
  privacyOptOut: string;
  privacyFooterDate: string;
  close: string;

  supportLabel: string;
  contactTitle: string;
  contactSub: string;
  contactLead: string;
  contactReply: string;
  contactNoForm: string;

  footerBlurb: string;
  footerAbout: string;
  footerFaq: string;
  footerContact: string;
  footerPrivacy: string;
  footerCookie: string;
  footerTerms: string;
  footerSummary: string;
  copyright: string;
  footerBestPractice: string;

  strengthNoPassword: string;
  strengthExcellent: string;
  strengthStrong: string;
  strengthGood: string;
  strengthFair: string;
  strengthVeryWeak: string;

  enterPassword: string;
  fbLength: string;
  fbUpper: string;
  fbLower: string;
  fbNumber: string;
  fbSymbol: string;
  fbRepeated: string;
  fbSequential: string;
  fbDictionary: string;
  fbExcellent: string;
  fbStrong: string;

  crackInstant: string;
  crackMinute: string;
  crackMinutes: (n: number) => string;
  crackHours: (n: number) => string;
  crackDays: (n: number) => string;
  crackYears: (n: number) => string;
  crackCenturies: string;
}

const en: Strings = {
  tagline: 'SECURE • PRIVATE',
  navGenerator: 'Generator',
  navChecker: 'Strength Checker',
  navAbout: 'About',
  navFaq: 'FAQ',
  navContact: 'Contact',
  navPrivacy: 'Privacy',
  ctaGenerate: 'Generate Password',
  mobilePrivacy: 'Privacy Policy',
  mobileGenerate: 'Generate Secure Password',
  menuLabel: 'Menu',

  heroBadge: '100% CLIENT-SIDE • PASSWORDS STAY IN YOUR BROWSER',
  heroTitle1: 'Generate passwords.',
  heroTitle2: 'Stay protected.',
  heroSub:
    'Professional-grade password generator and analyzer. Everything runs locally in your browser — the passwords you generate or check are never sent to us.',
  heroStart: 'Start Generating',
  heroCheck: 'Check Password Strength',
  heroCrypto: 'Uses secure',

  tool1: 'TOOL 01',
  genTitle: 'Password Generator',
  genBadge: 'CRYPTO SECURE',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  copy: 'COPY',
  copied: '✓ COPIED',
  strengthLabel: 'PASSWORD STRENGTH',
  crackTimeLine: (time, bits) => `CRACK TIME: ${time} • ${bits} BITS ENTROPY`,
  lengthLabel: 'PASSWORD LENGTH',
  chars: 'CHARS',
  typesLabel: 'CHARACTER TYPES',
  typeUpper: 'Uppercase (A–Z)',
  typeLower: 'Lowercase (a–z)',
  typeNumbers: 'Numbers (0–9)',
  typeSymbols: 'Symbols (!@#$)',
  excludeTitle: 'Exclude Similar Characters',
  excludeDesc: 'Removes i, l, 1, L, o, 0, O to avoid confusion',
  generateBtn: 'GENERATE NEW PASSWORD',
  generateHint: 'Press Cmd/Ctrl + G to regenerate',
  recent: 'RECENTLY GENERATED',

  tool2: 'TOOL 02',
  checkTitle: 'Strength Checker',
  checkSub: 'Instant real-time analysis. Your password is never sent anywhere.',
  checkPlaceholder: 'Paste or type a password to analyze...',
  checkAria: 'Password to analyze',
  hide: 'HIDE',
  show: 'SHOW',
  estCrack: 'EST. CRACK TIME',
  entropy: 'ENTROPY',
  bits: 'bits',
  variety: 'CHARACTER VARIETY',
  recommendations: 'RECOMMENDATIONS',
  emptyState: 'Enter a password above to see a detailed breakdown',

  guideLabel: 'GUIDE',
  guideTitle: 'How to get the most out of these tools',
  guideParas: [
    'Start with the generator above. A length of 16 characters with all four character types selected is a sensible default for most accounts, and 20 or more is worth the extra length for email, banking and anything that can reset your other accounts. If you have to type the password yourself rather than letting a password manager fill it in, use the [passphrase generator](/passphrase-generator.html) instead: six random words are easier to remember and about as strong as a twelve-character random string.',
    'Copy the password straight into a password manager rather than a note, a document or a message to yourself. Because KeyGuard Pro does not store what it generates, the copy button is the only handover: once you close the tab, the password is gone unless you have saved it somewhere. Clear your clipboard afterwards if other people use the device.',
    'The strength checker is for passwords you already have. It counts the character types present, estimates entropy from the length and the size of the character set, and then applies penalties for common words, repeated characters and sequences such as abc or 123. The crack time shown beside the score assumes a fast offline attack at ten billion guesses per second, so treat it as a rough guide rather than a promise. A long password built from predictable words can score higher than it deserves, which is why the site also offers the [breach check](/breach-check.html): it tells you whether a password you already use has appeared in leaked data, while never sending the password itself anywhere.',
    'If you want the reasoning behind any of this, the [password security guides](/guides.html) cover [entropy](/guides/password-entropy-explained.html), [passphrases](/guides/passphrases-vs-random-passwords.html), [password managers](/guides/password-managers-explained.html), [two-factor authentication](/guides/two-factor-authentication-setup.html) and what to do [after a data breach](/guides/what-to-do-after-a-data-breach.html). The [FAQ](/faq.html) answers the short questions, including whether the generator is really random and whether it is safe to type a password into the checker.',
    'One limit worth stating plainly: no password strength score can tell you whether a particular account will be compromised. It cannot see the site\u2019s storage, your device or the people around you. What it can do is help you avoid the weaknesses that attackers try first, and pair a long unique password with a second factor wherever a service offers one.',
  ],

  missionLabel: 'OUR MISSION',
  aboutTitle: 'About KeyGuard Pro',
  aboutParas: [
    'KeyGuard Pro exists to make strong passwords the easy choice. The tools are free, they run in your browser, and they do not require an account, which means there is no profile to build and nothing to sign up for.',
    'It is built and maintained by Kent Williams, who writes the guides and answers the email. The [About page](/about.html) explains how the tools work and how the content is kept current.',
    'Every password you generate and every strength analysis happens entirely within your browser. We never see, store, or transmit your passwords — not even to our servers.',
    'Built for everyday users, journalists, developers, and professionals who demand the highest standards of client-side security.',
  ],

  faqLabel: 'HELP CENTER',
  faqTitle: 'Frequently Asked Questions',
  faq: [
    {
      q: 'How do I create a secure password?',
      a: 'Use a minimum of 14 characters. Combine uppercase, lowercase, numbers, and symbols. Avoid dictionary words, personal info, or repeating characters. The generator on this page does all of this for you automatically.',
    },
    {
      q: 'Is KeyGuard Pro really private?',
      a: 'Yes. Password generation and analysis happen in your browser using JavaScript, and the passwords you type are never sent to our servers. The page loads privacy-friendly aggregate analytics, which cannot see what you enter. The tools also work offline once the page has loaded.',
    },
    {
      q: 'Why should I use the password generator?',
      a: 'Humans are terrible at creating random passwords. Our tool uses cryptographically secure random number generation (window.crypto) to create truly unpredictable passwords that resist brute-force attacks.',
    },
    {
      q: 'How accurate is the strength checker?',
      a: 'It uses industry-standard entropy calculations and detects common patterns. While no estimator is perfect, it gives reliable guidance that aligns closely with modern password cracking techniques.',
    },
    {
      q: 'Can I use these passwords for everything?',
      a: 'Yes — but we strongly recommend using a dedicated password manager (like Bitwarden, 1Password, etc.) so you never have to remember them. Use a unique password for every account.',
    },
  ],

  privacyTitle: 'Privacy Policy',
  privacyUpdated: 'LAST UPDATED • NOVEMBER 26, 2026',
  privacyParas: [
    '**Passwords are generated and checked in your browser.** They are not sent to KeyGuard Pro and are not stored by us. The short list of recent passwords lives only in the memory of this open tab and disappears when you reload.',
    'The one exception on the site is the [breach check](/breach-check.html), which sends the first five characters of a locally computed hash to Have I Been Pwned and compares the result on your device. That page explains the method in full.',
  ],
  privacyAnalyticsTitle: 'Analytics and advertising',
  privacyAnalyticsBody:
    'The site loads Google Analytics for aggregate page statistics and Google AdSense for advertising. Google and its partners may use cookies to serve ads based on your previous visits to this or other sites. These services do not receive what you type into the tools.',
  privacyOptOut:
    'You can opt out of personalised advertising in [Google Ads Settings](https://adssettings.google.com). The full [Privacy Policy](/privacy-policy.html) and [Cookie Policy](/cookies.html) cover consent, cookies and deletion requests.',
  privacyFooterDate: 'Last updated: November 26, 2026.',
  close: 'Close',

  supportLabel: 'SUPPORT',
  contactTitle: 'Contact',
  contactSub: 'KeyGuard Pro is run by Kent Williams, so email is the fastest way to reach him.',
  contactLead: 'Questions, bug reports, corrections, and privacy or advertising requests:',
  contactReply:
    'We aim to reply within two business days. Please never send a real password: we do not need one to help, and we cannot recover a password because the site does not store it.',
  contactNoForm:
    'There is no contact form on this page, so nothing you write is collected here. The [Privacy Policy](/privacy-policy.html) explains how data is handled.',

  footerBlurb: 'Free, private, client-side password tools. Built to protect you.',
  footerAbout: 'About',
  footerFaq: 'FAQ',
  footerContact: 'Contact',
  footerPrivacy: 'Privacy Policy',
  footerCookie: 'Cookie Policy',
  footerTerms: 'Terms',
  footerSummary: 'Privacy summary',
  copyright: 'All rights reserved.',
  footerBestPractice:
    '**Cybersecurity best practice:** Use a password manager. Never reuse passwords across sites. Enable two-factor authentication wherever possible. A strong, unique password is your first line of defense against account takeovers.',

  strengthNoPassword: 'No Password',
  strengthExcellent: 'Excellent',
  strengthStrong: 'Strong',
  strengthGood: 'Good',
  strengthFair: 'Fair',
  strengthVeryWeak: 'Very Weak',

  enterPassword: 'Enter a password to analyze',
  fbLength: 'Use at least 12 characters for better security',
  fbUpper: 'Add uppercase letters',
  fbLower: 'Add lowercase letters',
  fbNumber: 'Include numbers',
  fbSymbol: 'Add symbols for higher entropy',
  fbRepeated: 'Avoid repeated characters like "aaa"',
  fbSequential: 'Avoid sequential patterns (abc, 123)',
  fbDictionary: 'Avoid common dictionary words',
  fbExcellent: 'Excellent password! Consider a password manager',
  fbStrong: 'Strong password — good job!',

  crackInstant: 'Instant',
  crackMinute: '< 1 minute',
  crackMinutes: (n) => `${n} minutes`,
  crackHours: (n) => `${n} hours`,
  crackDays: (n) => `${n} days`,
  crackYears: (n) => `${n} years`,
  crackCenturies: 'Centuries',
};

const es: Strings = {
  tagline: 'SEGURO • PRIVADO',
  navGenerator: 'Generador',
  navChecker: 'Comprobar fortaleza',
  navAbout: 'Acerca de',
  navFaq: 'Preguntas',
  navContact: 'Contacto',
  navPrivacy: 'Privacidad',
  ctaGenerate: 'Generar contraseña',
  mobilePrivacy: 'Política de privacidad',
  mobileGenerate: 'Generar contraseña segura',
  menuLabel: 'Menú',

  heroBadge: '100% EN TU NAVEGADOR • LAS CONTRASEÑAS NO SALEN DE ÉL',
  heroTitle1: 'Genera contraseñas.',
  heroTitle2: 'Mantente protegido.',
  heroSub:
    'Generador y analizador de contraseñas de nivel profesional. Todo se ejecuta localmente en tu navegador: las contraseñas que generas o compruebas nunca se nos envían.',
  heroStart: 'Empezar a generar',
  heroCheck: 'Comprobar fortaleza',
  heroCrypto: 'Usa',

  tool1: 'HERRAMIENTA 01',
  genTitle: 'Generador de contraseñas',
  genBadge: 'CRIPTO SEGURO',
  showPassword: 'Mostrar contraseña',
  hidePassword: 'Ocultar contraseña',
  copy: 'COPIAR',
  copied: '✓ COPIADA',
  strengthLabel: 'FORTALEZA DE LA CONTRASEÑA',
  crackTimeLine: (time, bits) => `TIEMPO DE DESCIFRADO: ${time} • ${bits} BITS DE ENTROPÍA`,
  lengthLabel: 'LONGITUD DE LA CONTRASEÑA',
  chars: 'CARACTERES',
  typesLabel: 'TIPOS DE CARACTERES',
  typeUpper: 'Mayúsculas (A–Z)',
  typeLower: 'Minúsculas (a–z)',
  typeNumbers: 'Números (0–9)',
  typeSymbols: 'Símbolos (!@#$)',
  excludeTitle: 'Excluir caracteres parecidos',
  excludeDesc: 'Elimina i, l, 1, L, o, 0 y O para evitar confusiones',
  generateBtn: 'GENERAR CONTRASEÑA NUEVA',
  generateHint: 'Pulsa Cmd/Ctrl + G para regenerar',
  recent: 'GENERADAS RECIENTEMENTE',

  tool2: 'HERRAMIENTA 02',
  checkTitle: 'Comprobador de fortaleza',
  checkSub: 'Análisis instantáneo en tiempo real. Tu contraseña no se envía a ningún sitio.',
  checkPlaceholder: 'Pega o escribe una contraseña para analizarla...',
  checkAria: 'Contraseña que quieres analizar',
  hide: 'OCULTAR',
  show: 'MOSTRAR',
  estCrack: 'TIEMPO ESTIMADO DE DESCIFRADO',
  entropy: 'ENTROPÍA',
  bits: 'bits',
  variety: 'VARIEDAD DE CARACTERES',
  recommendations: 'RECOMENDACIONES',
  emptyState: 'Escribe una contraseña arriba para ver un análisis detallado',

  guideLabel: 'GUÍA',
  guideTitle: 'Cómo sacar el máximo partido a estas herramientas',
  guideParas: [
    'Empieza por el generador de arriba. Una longitud de 16 caracteres con los cuatro tipos seleccionados es una opción sensata para la mayoría de las cuentas, y para el correo, la banca y cualquier cuenta que pueda restablecer las demás merece la pena subir a 20 o más. Si tienes que escribir la contraseña tú mismo en lugar de dejar que un gestor la rellene, usa el generador de frases de contraseña (en inglés): seis palabras aleatorias se recuerdan mejor y son casi tan fuertes como una cadena aleatoria de doce caracteres.',
    'Copia la contraseña directamente en un gestor de contraseñas, no en una nota, un documento ni un mensaje para ti mismo. Como KeyGuard Pro no guarda lo que genera, el botón de copiar es el único traspaso: al cerrar la pestaña, la contraseña desaparece salvo que la hayas guardado en algún sitio. Vacía el portapapeles después si otras personas usan el dispositivo.',
    'El comprobador de fortaleza sirve para las contraseñas que ya tienes. Cuenta los tipos de caracteres presentes, estima la entropía a partir de la longitud y el tamaño del conjunto de caracteres y después aplica penalizaciones por palabras habituales, caracteres repetidos y secuencias como abc o 123. El tiempo de descifrado que aparece junto a la puntuación supone un ataque offline rápido a diez mil millones de intentos por segundo, así que tómalo como una orientación aproximada y no como una garantía. Una contraseña larga formada por palabras predecibles puede puntuar más de lo que merece, y por eso el sitio ofrece también la [comprobación de filtraciones](/breach-check.html): te dice si una contraseña que ya usas ha aparecido en datos filtrados, sin enviar nunca la contraseña a ningún sitio.',
    'Si quieres el razonamiento que hay detrás de todo esto, las [guías de seguridad de contraseñas](/es/guides.html) tratan la entropía, las frases de contraseña, los gestores de contraseñas, la autenticación en dos pasos y qué hacer después de una filtración de datos. Las [preguntas frecuentes](/es/faq.html) responden a las dudas cortas, como si el generador es realmente aleatorio y si es seguro escribir una contraseña en el comprobador.',
    'Un límite que conviene decir con claridad: ninguna puntuación de fortaleza puede decirte si una cuenta concreta será comprometida. No ve el almacenamiento del sitio, tu dispositivo ni a las personas que tienes alrededor. Lo que sí hace es ayudarte a evitar las debilidades que los atacantes prueban primero y a combinar una contraseña larga y única con un segundo factor allí donde el servicio lo ofrezca.',
  ],

  missionLabel: 'NUESTRA MISIÓN',
  aboutTitle: 'Acerca de KeyGuard Pro',
  aboutParas: [
    'KeyGuard Pro existe para que elegir contraseñas fuertes sea lo más fácil. Las herramientas son gratuitas, se ejecutan en tu navegador y no requieren cuenta, así que no hay perfil que construir ni nada a lo que registrarse.',
    'Lo crea y lo mantiene Kent Williams, que escribe las guías y responde al correo. La [página Acerca de](/es/about.html) explica cómo funcionan las herramientas y cómo se mantiene actualizado el contenido.',
    'Cada contraseña que generas y cada análisis de fortaleza ocurren por completo dentro de tu navegador. Nunca vemos, guardamos ni transmitimos tus contraseñas, ni siquiera a nuestros servidores.',
    'Pensado para usuarios cotidianos, periodistas, desarrolladores y profesionales que exigen el máximo nivel de seguridad en el lado del cliente.',
  ],

  faqLabel: 'CENTRO DE AYUDA',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Cómo creo una contraseña segura?',
      a: 'Usa un mínimo de 14 caracteres. Combina mayúsculas, minúsculas, números y símbolos. Evita palabras del diccionario, datos personales y caracteres repetidos. El generador de esta página hace todo eso por ti automáticamente.',
    },
    {
      q: '¿KeyGuard Pro es realmente privado?',
      a: 'Sí. La generación y el análisis de contraseñas ocurren en tu navegador con JavaScript, y las contraseñas que escribes nunca se envían a nuestros servidores. La página carga estadísticas agregadas que respetan la privacidad y que no pueden ver lo que introduces. Las herramientas también funcionan sin conexión una vez cargada la página.',
    },
    {
      q: '¿Por qué debería usar el generador de contraseñas?',
      a: 'Las personas somos malas creando contraseñas aleatorias. Nuestra herramienta usa generación de números aleatorios criptográficamente segura (window.crypto) para crear contraseñas realmente impredecibles que resisten los ataques de fuerza bruta.',
    },
    {
      q: '¿Qué precisión tiene el comprobador de fortaleza?',
      a: 'Usa cálculos de entropía estándar en el sector y detecta patrones habituales. Ningún estimador es perfecto, pero ofrece una orientación fiable que se ajusta bastante a las técnicas modernas de descifrado de contraseñas.',
    },
    {
      q: '¿Puedo usar estas contraseñas para todo?',
      a: 'Sí, pero te recomendamos encarecidamente usar un gestor de contraseñas (como Bitwarden, 1Password, etc.) para no tener que recordarlas nunca. Usa una contraseña distinta para cada cuenta.',
    },
  ],

  privacyTitle: 'Política de privacidad',
  privacyUpdated: 'ÚLTIMA ACTUALIZACIÓN • 26 DE NOVIEMBRE DE 2026',
  privacyParas: [
    '**Las contraseñas se generan y se comprueban en tu navegador.** No se envían a KeyGuard Pro ni las guardamos. La breve lista de contraseñas recientes vive solo en la memoria de esta pestaña abierta y desaparece al recargar.',
    'La única excepción del sitio es la [comprobación de filtraciones](/es/breach-check.html), que envía los cinco primeros caracteres de un hash calculado localmente a Have I Been Pwned y compara el resultado en tu dispositivo. Esa página explica el método en detalle.',
  ],
  privacyAnalyticsTitle: 'Analítica y publicidad',
  privacyAnalyticsBody:
    'El sitio carga Google Analytics para estadísticas agregadas de páginas y Google AdSense para publicidad. Google y sus socios pueden usar cookies para mostrar anuncios basados en tus visitas anteriores a este u otros sitios. Estos servicios no reciben lo que escribes en las herramientas.',
  privacyOptOut:
    'Puedes desactivar la publicidad personalizada en los [Ajustes de anuncios de Google](https://adssettings.google.com). La [Política de privacidad](/es/privacy-policy.html) completa y la [Política de cookies](/es/cookies.html) cubren el consentimiento, las cookies y las solicitudes de eliminación.',
  privacyFooterDate: 'Última actualización: 26 de noviembre de 2026.',
  close: 'Cerrar',

  supportLabel: 'SOPORTE',
  contactTitle: 'Contacto',
  contactSub: 'KeyGuard Pro lo lleva Kent Williams, así que el correo es la vía más rápida para contactar con él.',
  contactLead: 'Preguntas, errores, correcciones y solicitudes sobre privacidad o publicidad:',
  contactReply:
    'Intentamos responder en un plazo de dos días laborables. No envíes nunca una contraseña real: no la necesitamos para ayudarte y no podemos recuperarla, porque el sitio no la guarda.',
  contactNoForm:
    'Esta página no tiene formulario de contacto, así que aquí no se recoge nada de lo que escribas. La [Política de privacidad](/es/privacy-policy.html) explica cómo se tratan los datos.',

  footerBlurb: 'Herramientas de contraseñas gratuitas, privadas y en tu navegador. Hechas para protegerte.',
  footerAbout: 'Acerca de',
  footerFaq: 'Preguntas',
  footerContact: 'Contacto',
  footerPrivacy: 'Privacidad',
  footerCookie: 'Cookies',
  footerTerms: 'Términos',
  footerSummary: 'Resumen de privacidad',
  copyright: 'Todos los derechos reservados.',
  footerBestPractice:
    '**Buenas prácticas de ciberseguridad:** usa un gestor de contraseñas. No reutilices contraseñas entre sitios. Activa la autenticación en dos pasos siempre que puedas. Una contraseña fuerte y única es tu primera defensa contra la apropiación de cuentas.',

  strengthNoPassword: 'Sin contraseña',
  strengthExcellent: 'Excelente',
  strengthStrong: 'Fuerte',
  strengthGood: 'Buena',
  strengthFair: 'Aceptable',
  strengthVeryWeak: 'Muy débil',

  enterPassword: 'Escribe una contraseña para analizarla',
  fbLength: 'Usa al menos 12 caracteres para más seguridad',
  fbUpper: 'Añade letras mayúsculas',
  fbLower: 'Añade letras minúsculas',
  fbNumber: 'Incluye números',
  fbSymbol: 'Añade símbolos para más entropía',
  fbRepeated: 'Evita caracteres repetidos como «aaa»',
  fbSequential: 'Evita secuencias (abc, 123)',
  fbDictionary: 'Evita palabras comunes del diccionario',
  fbExcellent: '¡Contraseña excelente! Plantéate usar un gestor de contraseñas',
  fbStrong: 'Contraseña fuerte, ¡buen trabajo!',

  crackInstant: 'Instantáneo',
  crackMinute: 'Menos de 1 minuto',
  crackMinutes: (n) => `${n} minutos`,
  crackHours: (n) => `${n} horas`,
  crackDays: (n) => `${n} días`,
  crackYears: (n) => `${n} años`,
  crackCenturies: 'Siglos',
};

const de: Strings = {
  tagline: 'SICHER • PRIVAT',
  navGenerator: 'Generator',
  navChecker: 'Stärke prüfen',
  navAbout: 'Über uns',
  navFaq: 'FAQ',
  navContact: 'Kontakt',
  navPrivacy: 'Datenschutz',
  ctaGenerate: 'Passwort erzeugen',
  mobilePrivacy: 'Datenschutzerklärung',
  mobileGenerate: 'Sicheres Passwort erzeugen',
  menuLabel: 'Menü',

  heroBadge: '100 % IM BROWSER • PASSWÖRTER BLEIBEN BEI DIR',
  heroTitle1: 'Passwörter erzeugen.',
  heroTitle2: 'Geschützt bleiben.',
  heroSub:
    'Passwortgenerator und Passwortanalyse auf professionellem Niveau. Alles läuft lokal in deinem Browser – die Passwörter, die du erzeugst oder prüfst, werden nie an uns gesendet.',
  heroStart: 'Jetzt erzeugen',
  heroCheck: 'Passwortstärke prüfen',
  heroCrypto: 'Nutzt sichere',

  tool1: 'WERKZEUG 01',
  genTitle: 'Passwortgenerator',
  genBadge: 'KRYPTOGRAFISCH SICHER',
  showPassword: 'Passwort anzeigen',
  hidePassword: 'Passwort verbergen',
  copy: 'KOPIEREN',
  copied: '✓ KOPIERT',
  strengthLabel: 'PASSWORTSTÄRKE',
  crackTimeLine: (time, bits) => `KNACKZEIT: ${time} • ${bits} BITS ENTROPIE`,
  lengthLabel: 'PASSWORTLÄNGE',
  chars: 'ZEICHEN',
  typesLabel: 'ZEICHENTYPEN',
  typeUpper: 'Großbuchstaben (A–Z)',
  typeLower: 'Kleinbuchstaben (a–z)',
  typeNumbers: 'Zahlen (0–9)',
  typeSymbols: 'Sonderzeichen (!@#$)',
  excludeTitle: 'Ähnliche Zeichen ausschließen',
  excludeDesc: 'Entfernt i, l, 1, L, o, 0 und O, um Verwechslungen zu vermeiden',
  generateBtn: 'NEUES PASSWORT ERZEUGEN',
  generateHint: 'Mit Cmd/Strg + G neu erzeugen',
  recent: 'ZULETZT ERZEUGT',

  tool2: 'WERKZEUG 02',
  checkTitle: 'Stärkeprüfung',
  checkSub: 'Sofortige Analyse in Echtzeit. Dein Passwort wird nirgendwohin gesendet.',
  checkPlaceholder: 'Passwort einfügen oder eingeben …',
  checkAria: 'Zu analysierendes Passwort',
  hide: 'VERBERGEN',
  show: 'ANZEIGEN',
  estCrack: 'GESCHÄTZTE KNACKZEIT',
  entropy: 'ENTROPIE',
  bits: 'Bits',
  variety: 'ZEICHENVIELFALT',
  recommendations: 'EMPFEHLUNGEN',
  emptyState: 'Gib oben ein Passwort ein, um eine ausführliche Auswertung zu sehen',

  guideLabel: 'RATGEBER',
  guideTitle: 'So holst du das Meiste aus diesen Werkzeugen heraus',
  guideParas: [
    'Beginne mit dem Generator oben. Eine Länge von 16 Zeichen mit allen vier Zeichentypen ist für die meisten Konten eine vernünftige Vorgabe; für E-Mail, Banking und alles, womit sich deine anderen Konten zurücksetzen lassen, lohnen 20 Zeichen oder mehr. Wenn du das Passwort selbst tippen musst, statt es von einem Passwortmanager einsetzen zu lassen, nimm lieber den [Passphrasen-Generator](/de/passphrase-generator.html): sechs zufällige Wörter sind leichter zu merken und etwa so stark wie eine zufällige Zeichenkette aus zwölf Zeichen.',
    'Kopiere das Passwort direkt in einen Passwortmanager und nicht in eine Notiz, ein Dokument oder eine Nachricht an dich selbst. Weil KeyGuard Pro nicht speichert, was es erzeugt, ist die Kopiertaste die einzige Übergabe: Sobald du den Tab schließt, ist das Passwort weg, wenn du es nicht woanders gesichert hast. Leere die Zwischenablage anschließend, wenn andere das Gerät mitbenutzen.',
    'Die Stärkeprüfung ist für Passwörter gedacht, die du schon hast. Sie zählt die vorhandenen Zeichentypen, schätzt die Entropie aus Länge und Größe des Zeichensatzes und zieht dann Punkte ab für gängige Wörter, wiederholte Zeichen und Folgen wie abc oder 123. Die angezeigte Knackzeit geht von einem schnellen Offline-Angriff mit zehn Milliarden Versuchen pro Sekunde aus – betrachte sie als grobe Orientierung und nicht als Versprechen. Ein langes Passwort aus vorhersehbaren Wörtern kann besser abschneiden, als es verdient; deshalb bietet die Seite zusätzlich die [Datenleck-Prüfung](/de/breach-check.html): Sie zeigt, ob ein bereits verwendetes Passwort in geleakten Daten aufgetaucht ist, ohne das Passwort selbst irgendwohin zu senden.',
    'Wenn du die Begründung dahinter nachlesen willst, behandeln die [Ratgeber zur Passwortsicherheit](/de/guides.html) [Entropie](/de/guides/password-entropy-explained.html), [Passphrasen](/de/guides/passphrases-vs-random-passwords.html), [Passwortmanager](/de/guides/password-managers-explained.html), [Zwei-Faktor-Authentifizierung](/de/guides/two-factor-authentication-setup.html) und was nach einem [Datenleck zu tun ist](/de/guides/what-to-do-after-a-data-breach.html). Die [FAQ](/de/faq.html) beantworten die kurzen Fragen, etwa ob der Generator wirklich zufällig ist und ob es sicher ist, ein Passwort in die Prüfung einzugeben.',
    'Eine Grenze sollte klar sein: Keine Stärkebewertung kann dir sagen, ob ein bestimmtes Konto kompromittiert wird. Sie sieht weder die Speicherung der Website noch dein Gerät oder die Menschen um dich herum. Was sie kann: dir helfen, die Schwächen zu vermeiden, die Angreifer zuerst ausprobieren, und ein langes, einzigartiges Passwort mit einem zweiten Faktor zu kombinieren, wo immer ein Dienst ihn anbietet.',
  ],

  missionLabel: 'UNSERE AUFGABE',
  aboutTitle: 'Über KeyGuard Pro',
  aboutParas: [
    'KeyGuard Pro gibt es, damit starke Passwörter die einfache Wahl sind. Die Werkzeuge sind kostenlos, laufen in deinem Browser und brauchen kein Konto – es gibt also kein Profil, das aufgebaut würde, und keine Anmeldung.',
    'Entwickelt und gepflegt wird die Seite von Kent Williams, der die Ratgeber schreibt und die E-Mails beantwortet. Die [Seite Über uns](/de/about.html) erklärt, wie die Werkzeuge funktionieren und wie die Inhalte aktuell gehalten werden.',
    'Jedes erzeugte Passwort und jede Stärkeanalyse findet vollständig in deinem Browser statt. Wir sehen, speichern und übertragen deine Passwörter nie – auch nicht an unsere Server.',
    'Gemacht für Alltagsnutzer, Journalisten, Entwickler und Fachleute, die höchste Ansprüche an Sicherheit im Browser stellen.',
  ],

  faqLabel: 'HILFE',
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      q: 'Wie erstelle ich ein sicheres Passwort?',
      a: 'Nutze mindestens 14 Zeichen. Kombiniere Groß- und Kleinbuchstaben, Zahlen und Sonderzeichen. Vermeide Wörterbuchwörter, persönliche Angaben und wiederholte Zeichen. Der Generator auf dieser Seite erledigt das automatisch für dich.',
    },
    {
      q: 'Ist KeyGuard Pro wirklich privat?',
      a: 'Ja. Erzeugung und Analyse der Passwörter laufen in deinem Browser mit JavaScript, und die Passwörter, die du eingibst, werden nie an unsere Server gesendet. Die Seite lädt datenschutzfreundliche aggregierte Statistiken, die nicht sehen können, was du eingibst. Nach dem Laden funktionieren die Werkzeuge auch offline.',
    },
    {
      q: 'Warum sollte ich den Passwortgenerator nutzen?',
      a: 'Menschen sind schlecht darin, zufällige Passwörter zu erfinden. Unser Werkzeug nutzt kryptografisch sichere Zufallszahlen (window.crypto), um wirklich unvorhersehbare Passwörter zu erzeugen, die Brute-Force-Angriffen standhalten.',
    },
    {
      q: 'Wie genau ist die Stärkeprüfung?',
      a: 'Sie verwendet branchenübliche Entropieberechnungen und erkennt gängige Muster. Kein Schätzer ist perfekt, aber sie liefert eine verlässliche Orientierung, die modernen Knackmethoden nahekommt.',
    },
    {
      q: 'Kann ich diese Passwörter überall verwenden?',
      a: 'Ja – aber wir empfehlen dringend einen eigenen Passwortmanager (etwa Bitwarden, 1Password und ähnliche), damit du sie nie merken musst. Nutze für jedes Konto ein eigenes Passwort.',
    },
  ],

  privacyTitle: 'Datenschutzerklärung',
  privacyUpdated: 'ZULETZT AKTUALISIERT • 26. NOVEMBER 2026',
  privacyParas: [
    '**Passwörter werden in deinem Browser erzeugt und geprüft.** Sie werden nicht an KeyGuard Pro gesendet und nicht von uns gespeichert. Die kurze Liste der zuletzt erzeugten Passwörter liegt nur im Speicher dieses offenen Tabs und verschwindet beim Neuladen.',
    'Die einzige Ausnahme auf der Seite ist die [Datenleck-Prüfung](/de/breach-check.html): Sie sendet die ersten fünf Zeichen eines lokal berechneten Hashes an Have I Been Pwned und vergleicht das Ergebnis auf deinem Gerät. Diese Seite erklärt das Verfahren vollständig.',
  ],
  privacyAnalyticsTitle: 'Analyse und Werbung',
  privacyAnalyticsBody:
    'Die Seite lädt Google Analytics für aggregierte Seitenstatistiken und Google AdSense für Werbung. Google und seine Partner können Cookies verwenden, um Anzeigen auf Grundlage deiner früheren Besuche dieser oder anderer Websites auszuspielen. Diese Dienste erhalten nicht, was du in die Werkzeuge eingibst.',
  privacyOptOut:
    'Du kannst personalisierte Werbung in den [Google-Anzeigeneinstellungen](https://adssettings.google.com) deaktivieren. Die vollständige [Datenschutzerklärung](/de/privacy-policy.html) und die [Cookie-Richtlinie](/de/cookies.html) behandeln Einwilligung, Cookies und Löschanträge.',
  privacyFooterDate: 'Zuletzt aktualisiert: 26. November 2026.',
  close: 'Schließen',

  supportLabel: 'SUPPORT',
  contactTitle: 'Kontakt',
  contactSub: 'KeyGuard Pro wird von Kent Williams betrieben – E-Mail ist der schnellste Weg zu ihm.',
  contactLead: 'Fragen, Fehlerberichte, Korrekturen sowie Datenschutz- oder Werbeanliegen:',
  contactReply:
    'Wir antworten in der Regel innerhalb von zwei Werktagen. Sende nie ein echtes Passwort: Wir brauchen keines, um zu helfen, und wir können keines wiederherstellen, weil die Seite es nicht speichert.',
  contactNoForm:
    'Diese Seite hat kein Kontaktformular, es wird hier also nichts von dem gesammelt, was du schreibst. Die [Datenschutzerklärung](/de/privacy-policy.html) erklärt, wie Daten behandelt werden.',

  footerBlurb: 'Kostenlose, private Passwortwerkzeuge im Browser. Gebaut, um dich zu schützen.',
  footerAbout: 'Über uns',
  footerFaq: 'FAQ',
  footerContact: 'Kontakt',
  footerPrivacy: 'Datenschutz',
  footerCookie: 'Cookie-Richtlinie',
  footerTerms: 'AGB',
  footerSummary: 'Datenschutz-Überblick',
  copyright: 'Alle Rechte vorbehalten.',
  footerBestPractice:
    '**Best Practices für Sicherheit:** Nutze einen Passwortmanager. Verwende Passwörter nicht mehrfach. Aktiviere Zwei-Faktor-Authentifizierung, wo immer es möglich ist. Ein starkes, einzigartiges Passwort ist deine erste Verteidigung gegen die Übernahme von Konten.',

  strengthNoPassword: 'Kein Passwort',
  strengthExcellent: 'Ausgezeichnet',
  strengthStrong: 'Stark',
  strengthGood: 'Gut',
  strengthFair: 'Mittel',
  strengthVeryWeak: 'Sehr schwach',

  enterPassword: 'Gib ein Passwort zur Analyse ein',
  fbLength: 'Nutze mindestens 12 Zeichen für mehr Sicherheit',
  fbUpper: 'Großbuchstaben hinzufügen',
  fbLower: 'Kleinbuchstaben hinzufügen',
  fbNumber: 'Zahlen einbeziehen',
  fbSymbol: 'Sonderzeichen für mehr Entropie hinzufügen',
  fbRepeated: 'Wiederholte Zeichen wie „aaa“ vermeiden',
  fbSequential: 'Folgen wie abc oder 123 vermeiden',
  fbDictionary: 'Gängige Wörterbuchwörter vermeiden',
  fbExcellent: 'Ausgezeichnetes Passwort! Denk über einen Passwortmanager nach',
  fbStrong: 'Starkes Passwort – gut gemacht!',

  crackInstant: 'Sofort',
  crackMinute: '< 1 Minute',
  crackMinutes: (n) => `${n} Minuten`,
  crackHours: (n) => `${n} Stunden`,
  crackDays: (n) => `${n} Tage`,
  crackYears: (n) => `${n} Jahre`,
  crackCenturies: 'Jahrhunderte',
};

export const STRINGS: Record<Lang, Strings> = { en, es, de };

/** Turns "text with [a link](/path)" into React nodes, so links survive translation. */
export function rich(text: string): React.ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return React.createElement(
        'a',
        { key: i, href: link[2], className: 'text-emerald-400 underline' },
        link[1]
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return React.createElement('strong', { key: i }, bold[1]);
    return part;
  });
}
