import React from 'react';

export type Lang = 'en' | 'es' | 'de' | 'nl' | 'fr' | 'pt';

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
  langLabel: string;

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
  checkWarning: string;
  estimateNote: string;
  navPassphrase: string;
  navBreach: string;
  adLabel: string;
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
  langLabel: 'Language',

  heroBadge: '100% CLIENT-SIDE • PASSWORDS STAY IN YOUR BROWSER',
  heroTitle1:
    'KeyGuard Pro: Free Browser Password Generator, Passphrase & Breach Checker for Everyday Users and Professionals',
  heroTitle2: '',
  heroSub:
    'KeyGuard Pro gives everyday users, developers, journalists, and professionals free browser-based security tools - a random password generator, passphrase generator, strength checker, and breach check tool - available online anywhere. Everything runs locally in your browser, so the passwords you generate or test are never sent to a server or stored anywhere.',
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
  checkPlaceholder: 'Type a test password, not one you use...',
  checkWarning:
    'Test with a made-up password. Never type a password you still use into any website, including this one. The result is an educational estimate, not a security guarantee.',
  estimateNote:
    'Entropy and crack time are rough estimates, shown for education only. They assume a fast offline attack and cannot know whether a password has leaked. Do not rely on them to judge a real account.',
  navPassphrase: 'Passphrase generator',
  navBreach: 'Breach check',
  adLabel: 'Advertisement',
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
    'The strength checker is for passwords you already have. It counts the character types present, estimates entropy from the length and the size of the character set, and then applies penalties for common words, repeated characters and sequences such as abc or 123. The crack time shown beside the score assumes a fast offline attack at ten billion guesses per second, so treat it as a rough guide rather than a promise. A long password built from predictable words can score higher than it deserves, which is why the site also offers the [breach check](/breach-check.html): it tells you whether an old password you are replacing has appeared in leaked data, while never sending the password itself anywhere.',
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
      a: 'It is an estimate for education, not a measurement. The score comes from length, character variety and a few pattern checks, and the crack time assumes a fast offline attack. No estimator can know whether a password has appeared in a leak or how a particular website stores it, so treat the result as a rough guide.',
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
  langLabel: 'Idioma',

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
  checkPlaceholder: 'Escribe una contraseña de prueba, no una que uses...',
  checkWarning:
    'Prueba con una contraseña inventada. Nunca escribas en una web, tampoco en esta, una contraseña que sigas usando. El resultado es una estimación educativa, no una garantía de seguridad.',
  estimateNote:
    'La entropía y el tiempo de descifrado son estimaciones aproximadas y solo tienen valor educativo. Suponen un ataque rápido sin conexión y no pueden saber si una contraseña se ha filtrado.',
  navPassphrase: 'Generador de frases',
  navBreach: 'Comprobar filtraciones',
  adLabel: 'Publicidad',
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
  langLabel: 'Sprache',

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
  checkPlaceholder: 'Ein Testpasswort eingeben, kein echtes …',
  checkWarning:
    'Nutze zum Testen ein erfundenes Passwort. Gib niemals ein Passwort, das du noch verwendest, auf einer Website ein – auch nicht auf dieser. Das Ergebnis ist eine Schätzung zur Veranschaulichung, keine Sicherheitsgarantie.',
  estimateNote:
    'Entropie und Knackzeit sind grobe Schätzungen und dienen nur der Veranschaulichung. Sie setzen einen schnellen Offline-Angriff voraus und können nicht wissen, ob ein Passwort bereits aufgetaucht ist.',
  navPassphrase: 'Passphrasen-Generator',
  navBreach: 'Datenleck prüfen',
  adLabel: 'Anzeige',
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

const nl: Strings = {
  tagline: 'VEILIG • PRIVÉ',
  navGenerator: 'Generator',
  navChecker: 'Sterkte checken',
  navAbout: 'Over ons',
  navFaq: 'FAQ',
  navContact: 'Contact',
  navPrivacy: 'Privacy',
  ctaGenerate: 'Wachtwoord genereren',
  mobilePrivacy: 'Privacybeleid',
  mobileGenerate: 'Veilig wachtwoord genereren',
  menuLabel: 'Menu',
  langLabel: 'Taal',

  heroBadge: '100% IN JE BROWSER • WACHTWOORDEN BLIJVEN BIJ JOU',
  heroTitle1: 'Genereer wachtwoorden.',
  heroTitle2: 'Blijf beschermd.',
  heroSub:
    'Wachtwoordgenerator en -analyse van professioneel niveau. Alles draait lokaal in je browser – de wachtwoorden die je genereert of controleert, worden nooit naar ons verstuurd.',
  heroStart: 'Begin met genereren',
  heroCheck: 'Wachtwoordsterkte checken',
  heroCrypto: 'Gebruikt veilige',

  tool1: 'TOOL 01',
  genTitle: 'Wachtwoordgenerator',
  genBadge: 'CRYPTO VEILIG',
  showPassword: 'Wachtwoord tonen',
  hidePassword: 'Wachtwoord verbergen',
  copy: 'KOPIËREN',
  copied: '✓ GEKOPIEERD',
  strengthLabel: 'WACHTWOORDSTERKTE',
  crackTimeLine: (time, bits) => `KRAAKTIJD: ${time} • ${bits} BITS ENTROPIE`,
  lengthLabel: 'WACHTWOORDLENGTE',
  chars: 'TEKENS',
  typesLabel: 'TEKENTYPES',
  typeUpper: 'Hoofdletters (A–Z)',
  typeLower: 'Kleine letters (a–z)',
  typeNumbers: 'Cijfers (0–9)',
  typeSymbols: 'Symbolen (!@#$)',
  excludeTitle: 'Vergelijkbare tekens uitsluiten',
  excludeDesc: 'Verwijdert i, l, 1, L, o, 0 en O om verwarring te voorkomen',
  generateBtn: 'NIEUW WACHTWOORD GENEREREN',
  generateHint: 'Druk op Cmd/Ctrl + G om opnieuw te genereren',
  recent: 'RECENT GEGENEREERD',

  tool2: 'TOOL 02',
  checkTitle: 'Sterktecheck',
  checkSub: 'Directe analyse in realtime. Je wachtwoord wordt nergens naartoe gestuurd.',
  checkPlaceholder: 'Typ een testwachtwoord, niet een dat je gebruikt...',
  checkWarning:
    'Test met een verzonnen wachtwoord. Typ nooit een wachtwoord dat je nog gebruikt op een website, ook niet op deze. De uitslag is een schatting voor uitleg, geen veiligheidsgarantie.',
  estimateNote:
    'Entropie en kraaktijd zijn ruwe schattingen en alleen bedoeld als uitleg. Ze gaan uit van een snelle offlineaanval en kunnen niet weten of een wachtwoord is gelekt.',
  navPassphrase: 'Wachtwoordzin-generator',
  navBreach: 'Datalek checken',
  adLabel: 'Advertentie',
  checkAria: 'Wachtwoord om te analyseren',
  hide: 'VERBERGEN',
  show: 'TONEN',
  estCrack: 'GESCHATTE KRAAKTIJD',
  entropy: 'ENTROPIE',
  bits: 'bits',
  variety: 'TEKENVARIATIE',
  recommendations: 'AANBEVELINGEN',
  emptyState: 'Vul hierboven een wachtwoord in voor een uitgebreide analyse',

  guideLabel: 'GIDS',
  guideTitle: 'Zo haal je het meeste uit deze tools',
  guideParas: [
    'Begin met de generator hierboven. Een lengte van 16 tekens met alle vier tekentypes is voor de meeste accounts een verstandige standaard, en voor e-mail, bankieren en alles waarmee je je andere accounts kunt herstellen zijn 20 tekens of meer de moeite waard. Moet je het wachtwoord zelf typen in plaats van het door een wachtwoordmanager te laten invullen, gebruik dan de [wachtwoordzin-generator](/nl/passphrase-generator.html): zes willekeurige woorden zijn makkelijker te onthouden en ongeveer even sterk als een willekeurige reeks van twaalf tekens.',
    'Kopieer het wachtwoord rechtstreeks naar een wachtwoordmanager en niet naar een notitie, document of bericht aan jezelf. Omdat KeyGuard Pro niet opslaat wat het genereert, is de kopieerknop de enige overdracht: zodra je het tabblad sluit, is het wachtwoord weg tenzij je het ergens hebt bewaard. Maak je klembord daarna leeg als anderen het apparaat gebruiken.',
    'De sterktecheck is bedoeld voor wachtwoorden die je al hebt. Hij telt de aanwezige tekentypes, schat de entropie uit de lengte en de grootte van de tekenset en trekt daarna punten af voor veelvoorkomende woorden, herhaalde tekens en reeksen zoals abc of 123. De getoonde kraaktijd gaat uit van een snelle offlineaanval met tien miljard pogingen per seconde, dus zie die als een ruwe richtlijn en niet als een belofte. Een lang wachtwoord van voorspelbare woorden kan hoger scoren dan het verdient, en daarom biedt de site ook de [datalek-check](/nl/breach-check.html): die laat zien of een wachtwoord dat je al gebruikt in gelekte data is opgedoken, zonder het wachtwoord zelf ergens naartoe te sturen.',
    'Wil je de redenering erachter nalezen, dan behandelen de [gidsen over wachtwoordveiligheid](/nl/guides.html) [entropie](/nl/guides/password-entropy-explained.html), [wachtwoordzinnen](/nl/guides/passphrases-vs-random-passwords.html), [wachtwoordmanagers](/nl/guides/password-managers-explained.html), [tweestapsverificatie](/nl/guides/two-factor-authentication-setup.html) en wat je moet doen [na een datalek](/nl/guides/what-to-do-after-a-data-breach.html). De [FAQ](/nl/faq.html) beantwoordt de korte vragen, waaronder of de generator echt willekeurig is en of het veilig is een wachtwoord in de check te typen.',
    'Eén grens is het vermelden waard: geen enkele sterktebeoordeling kan je vertellen of een bepaald account wordt overgenomen. Ze ziet de opslag van de site niet, je apparaat niet en de mensen om je heen niet. Wat ze wel kan, is je helpen de zwaktes te vermijden die aanvallers als eerste proberen, en een lang, uniek wachtwoord te combineren met een tweede factor waar een dienst die aanbiedt.',
  ],

  missionLabel: 'ONZE MISSIE',
  aboutTitle: 'Over KeyGuard Pro',
  aboutParas: [
    'KeyGuard Pro bestaat om sterke wachtwoorden de makkelijke keuze te maken. De tools zijn gratis, draaien in je browser en vragen geen account, dus er is geen profiel om op te bouwen en niets om je voor aan te melden.',
    'De site wordt gebouwd en onderhouden door Kent Williams, die de gidsen schrijft en de e-mail beantwoordt. De [pagina Over ons](/nl/about.html) legt uit hoe de tools werken en hoe de inhoud actueel blijft.',
    'Elk wachtwoord dat je genereert en elke sterkteanalyse gebeurt volledig in je browser. We zien, bewaren of versturen je wachtwoorden nooit – ook niet naar onze servers.',
    'Gemaakt voor alledaagse gebruikers, journalisten, ontwikkelaars en professionals die het hoogste niveau van veiligheid in de browser eisen.',
  ],

  faqLabel: 'HELPCENTRUM',
  faqTitle: 'Veelgestelde vragen',
  faq: [
    {
      q: 'Hoe maak ik een veilig wachtwoord?',
      a: 'Gebruik minstens 14 tekens. Combineer hoofdletters, kleine letters, cijfers en symbolen. Vermijd woordenboekwoorden, persoonlijke gegevens en herhaalde tekens. De generator op deze pagina doet dat automatisch voor je.',
    },
    {
      q: 'Is KeyGuard Pro echt privé?',
      a: 'Ja. Het genereren en analyseren van wachtwoorden gebeurt in je browser met JavaScript, en de wachtwoorden die je typt worden nooit naar onze servers gestuurd. De pagina laadt privacyvriendelijke geaggregeerde statistieken die niet kunnen zien wat je invoert. Na het laden werken de tools ook offline.',
    },
    {
      q: 'Waarom zou ik de wachtwoordgenerator gebruiken?',
      a: 'Mensen zijn slecht in het bedenken van willekeurige wachtwoorden. Onze tool gebruikt cryptografisch veilige toevalsgetallen (window.crypto) om echt onvoorspelbare wachtwoorden te maken die brute-forceaanvallen weerstaan.',
    },
    {
      q: 'Hoe nauwkeurig is de sterktecheck?',
      a: 'Hij gebruikt entropieberekeningen die in de sector gangbaar zijn en herkent veelvoorkomende patronen. Geen enkele schatter is perfect, maar hij geeft betrouwbare richting die dicht bij moderne kraaktechnieken ligt.',
    },
    {
      q: 'Kan ik deze wachtwoorden overal voor gebruiken?',
      a: 'Ja – maar we raden sterk een eigen wachtwoordmanager aan (zoals Bitwarden, 1Password en vergelijkbare), zodat je ze nooit hoeft te onthouden. Gebruik voor elk account een eigen wachtwoord.',
    },
  ],

  privacyTitle: 'Privacybeleid',
  privacyUpdated: 'LAATST BIJGEWERKT • 26 NOVEMBER 2026',
  privacyParas: [
    '**Wachtwoorden worden in je browser gegenereerd en gecontroleerd.** Ze worden niet naar KeyGuard Pro gestuurd en niet door ons opgeslagen. De korte lijst met recente wachtwoorden leeft alleen in het geheugen van dit open tabblad en verdwijnt bij het herladen.',
    'De enige uitzondering op de site is de [datalek-check](/nl/breach-check.html), die de eerste vijf tekens van een lokaal berekende hash naar Have I Been Pwned stuurt en het resultaat op je apparaat vergelijkt. Die pagina legt de methode volledig uit.',
  ],
  privacyAnalyticsTitle: 'Analyse en advertenties',
  privacyAnalyticsBody:
    'De site laadt Google Analytics voor geaggregeerde paginastatistieken en Google AdSense voor advertenties. Google en zijn partners kunnen cookies gebruiken om advertenties te tonen op basis van je eerdere bezoeken aan deze of andere sites. Deze diensten ontvangen niet wat je in de tools typt.',
  privacyOptOut:
    'Je kunt gepersonaliseerde advertenties uitzetten in de [Google-advertentie-instellingen](https://adssettings.google.com). Het volledige [privacybeleid](/nl/privacy-policy.html) en het [cookiebeleid](/nl/cookies.html) behandelen toestemming, cookies en verwijderverzoeken.',
  privacyFooterDate: 'Laatst bijgewerkt: 26 november 2026.',
  close: 'Sluiten',

  supportLabel: 'SUPPORT',
  contactTitle: 'Contact',
  contactSub: 'KeyGuard Pro wordt gerund door Kent Williams, dus e-mail is de snelste manier om hem te bereiken.',
  contactLead: 'Vragen, foutmeldingen, correcties en verzoeken over privacy of advertenties:',
  contactReply:
    'We proberen binnen twee werkdagen te antwoorden. Stuur nooit een echt wachtwoord: we hebben er geen nodig om te helpen en we kunnen er geen herstellen, omdat de site het niet opslaat.',
  contactNoForm:
    'Deze pagina heeft geen contactformulier, dus er wordt hier niets van wat je schrijft verzameld. Het [privacybeleid](/nl/privacy-policy.html) legt uit hoe met gegevens wordt omgegaan.',

  footerBlurb: 'Gratis, privé wachtwoordtools in je browser. Gebouwd om je te beschermen.',
  footerAbout: 'Over ons',
  footerFaq: 'FAQ',
  footerContact: 'Contact',
  footerPrivacy: 'Privacybeleid',
  footerCookie: 'Cookiebeleid',
  footerTerms: 'Voorwaarden',
  footerSummary: 'Privé-overzicht',
  copyright: 'Alle rechten voorbehouden.',
  footerBestPractice:
    '**Beste praktijken voor veiligheid:** gebruik een wachtwoordmanager. Hergebruik wachtwoorden niet op verschillende sites. Zet tweestapsverificatie aan waar dat kan. Een sterk, uniek wachtwoord is je eerste verdediging tegen accountovername.',

  strengthNoPassword: 'Geen wachtwoord',
  strengthExcellent: 'Uitstekend',
  strengthStrong: 'Sterk',
  strengthGood: 'Goed',
  strengthFair: 'Redelijk',
  strengthVeryWeak: 'Zeer zwak',

  enterPassword: 'Vul een wachtwoord in om te analyseren',
  fbLength: 'Gebruik minstens 12 tekens voor meer veiligheid',
  fbUpper: 'Voeg hoofdletters toe',
  fbLower: 'Voeg kleine letters toe',
  fbNumber: 'Gebruik cijfers',
  fbSymbol: 'Voeg symbolen toe voor meer entropie',
  fbRepeated: 'Vermijd herhaalde tekens zoals "aaa"',
  fbSequential: 'Vermijd reeksen (abc, 123)',
  fbDictionary: 'Vermijd veelvoorkomende woordenboekwoorden',
  fbExcellent: 'Uitstekend wachtwoord! Denk aan een wachtwoordmanager',
  fbStrong: 'Sterk wachtwoord – goed gedaan!',

  crackInstant: 'Direct',
  crackMinute: '< 1 minuut',
  crackMinutes: (n) => `${n} minuten`,
  crackHours: (n) => `${n} uur`,
  crackDays: (n) => `${n} dagen`,
  crackYears: (n) => `${n} jaar`,
  crackCenturies: 'Eeuwen',
};

const fr: Strings = {
  tagline: 'SÉCURISÉ • PRIVÉ',
  navGenerator: 'Générateur',
  navChecker: 'Analyseur de force',
  navAbout: 'À propos',
  navFaq: 'FAQ',
  navContact: 'Contact',
  navPrivacy: 'Confidentialité',
  ctaGenerate: 'Générer un mot de passe',
  mobilePrivacy: 'Politique de confidentialité',
  mobileGenerate: 'Générer un mot de passe sécurisé',
  menuLabel: 'Menu',
  langLabel: 'Langue',

  heroBadge: '100 % DANS VOTRE NAVIGATEUR • LES MOTS DE PASSE RESTENT CHEZ VOUS',
  heroTitle1: 'Générez des mots de passe.',
  heroTitle2: 'Restez protégé.',
  heroSub:
    'Générateur et analyseur de mots de passe de qualité professionnelle. Tout s’exécute localement dans votre navigateur — les mots de passe que vous générez ou vérifiez ne nous sont jamais envoyés.',
  heroStart: 'Commencer à générer',
  heroCheck: 'Vérifier la force d’un mot de passe',
  heroCrypto: 'Utilise',

  tool1: 'OUTIL 01',
  genTitle: 'Générateur de mots de passe',
  genBadge: 'CRYPTO SÉCURISÉ',
  showPassword: 'Afficher le mot de passe',
  hidePassword: 'Masquer le mot de passe',
  copy: 'COPIER',
  copied: '✓ COPIÉ',
  strengthLabel: 'FORCE DU MOT DE PASSE',
  crackTimeLine: (time, bits) => `TEMPS DE CASSAGE : ${time} • ${bits} BITS D’ENTROPIE`,
  lengthLabel: 'LONGUEUR DU MOT DE PASSE',
  chars: 'CARACTÈRES',
  typesLabel: 'TYPES DE CARACTÈRES',
  typeUpper: 'Majuscules (A–Z)',
  typeLower: 'Minuscules (a–z)',
  typeNumbers: 'Chiffres (0–9)',
  typeSymbols: 'Symboles (!@#$)',
  excludeTitle: 'Exclure les caractères similaires',
  excludeDesc: 'Supprime i, l, 1, L, o, 0 et O pour éviter les confusions',
  generateBtn: 'GÉNÉRER UN NOUVEAU MOT DE PASSE',
  generateHint: 'Appuyez sur Cmd/Ctrl + G pour régénérer',
  recent: 'GÉNÉRÉS RÉCEMMENT',

  tool2: 'OUTIL 02',
  checkTitle: 'Analyseur de force',
  checkSub: 'Analyse instantanée en temps réel. Votre mot de passe n’est jamais envoyé nulle part.',
  checkPlaceholder: 'Saisissez un mot de passe de test, pas le vôtre...',
  checkWarning:
    'Testez avec un mot de passe inventé. Ne saisissez jamais sur un site, y compris celui-ci, un mot de passe que vous utilisez encore. Le résultat est une estimation pédagogique, pas une garantie de sécurité.',
  estimateNote:
    'L’entropie et le temps de cassage sont des estimations approximatives, données à titre pédagogique. Elles supposent une attaque hors ligne rapide et ne peuvent pas savoir si un mot de passe a fuité.',
  navPassphrase: 'Générateur de phrases',
  navBreach: 'Vérifier une fuite',
  adLabel: 'Publicité',
  checkAria: 'Mot de passe à analyser',
  hide: 'MASQUER',
  show: 'AFFICHER',
  estCrack: 'TEMPS DE CASSAGE ESTIMÉ',
  entropy: 'ENTROPIE',
  bits: 'bits',
  variety: 'VARIÉTÉ DE CARACTÈRES',
  recommendations: 'RECOMMANDATIONS',
  emptyState: 'Saisissez un mot de passe ci-dessus pour voir une analyse détaillée',

  guideLabel: 'GUIDE',
  guideTitle: 'Comment tirer le meilleur parti de ces outils',
  guideParas: [
    'Commencez par le générateur ci-dessus. Une longueur de 16 caractères avec les quatre types sélectionnés est un choix raisonnable pour la plupart des comptes, et 20 ou plus valent la longueur supplémentaire pour le courriel, la banque et tout ce qui peut réinitialiser vos autres comptes. Si vous devez taper le mot de passe vous-même plutôt que de laisser un gestionnaire le remplir, utilisez plutôt le [générateur de phrases secrètes](/fr/passphrase-generator.html) : six mots aléatoires sont plus faciles à retenir et à peu près aussi solides qu’une chaîne aléatoire de douze caractères.',
    'Copiez le mot de passe directement dans un gestionnaire de mots de passe, et non dans une note, un document ou un message à vous-même. Comme KeyGuard Pro ne conserve pas ce qu’il génère, le bouton de copie est le seul transfert : une fois l’onglet fermé, le mot de passe a disparu si vous ne l’avez pas enregistré quelque part. Videz ensuite votre presse-papiers si d’autres personnes utilisent l’appareil.',
    'L’analyseur de force sert aux mots de passe que vous possédez déjà. Il compte les types de caractères présents, estime l’entropie à partir de la longueur et de la taille de l’ensemble de caractères, puis applique des pénalités pour les mots courants, les caractères répétés et les séquences comme abc ou 123. Le temps de cassage affiché à côté de la note suppose une attaque hors ligne rapide à dix milliards d’essais par seconde : considérez-le comme un repère approximatif, pas comme une promesse. Un long mot de passe fait de mots prévisibles peut obtenir une meilleure note qu’il ne le mérite, et c’est pourquoi le site propose aussi la [vérification de fuite](/fr/breach-check.html) : elle vous dit si un mot de passe que vous utilisez déjà figure dans des données divulguées, sans jamais l’envoyer nulle part.',
    'Si vous voulez le raisonnement derrière tout cela, les [guides de sécurité des mots de passe](/fr/guides.html) traitent de [l’entropie](/fr/guides/password-entropy-explained.html), des [phrases secrètes](/fr/guides/passphrases-vs-random-passwords.html), des [gestionnaires de mots de passe](/fr/guides/password-managers-explained.html), de la [double authentification](/fr/guides/two-factor-authentication-setup.html) et de ce qu’il faut faire [après une fuite de données](/fr/guides/what-to-do-after-a-data-breach.html). La [FAQ](/fr/faq.html) répond aux questions courtes, y compris si le générateur est vraiment aléatoire et s’il est sûr de taper un mot de passe dans l’analyseur.',
    'Une limite qu’il faut dire clairement : aucune note de force ne peut vous dire si un compte donné sera compromis. Elle ne voit ni le stockage du site, ni votre appareil, ni les personnes autour de vous. Ce qu’elle peut faire, c’est vous aider à éviter les faiblesses que les attaquants essaient d’abord, et à associer un long mot de passe unique à un second facteur partout où un service le propose.',
  ],

  missionLabel: 'NOTRE MISSION',
  aboutTitle: 'À propos de KeyGuard Pro',
  aboutParas: [
    'KeyGuard Pro existe pour que les mots de passe solides deviennent le choix facile. Les outils sont gratuits, fonctionnent dans votre navigateur et ne demandent aucun compte : il n’y a donc aucun profil à constituer et rien à quoi s’inscrire.',
    'Le site est conçu et maintenu par Kent Williams, qui rédige les guides et répond aux courriels. La [page À propos](/fr/about.html) explique comment les outils fonctionnent et comment le contenu reste à jour.',
    'Chaque mot de passe que vous générez et chaque analyse de force se déroulent entièrement dans votre navigateur. Nous ne voyons, ne conservons et ne transmettons jamais vos mots de passe — pas même à nos serveurs.',
    'Conçu pour les utilisateurs du quotidien, les journalistes, les développeurs et les professionnels qui exigent le plus haut niveau de sécurité côté navigateur.',
  ],

  faqLabel: 'CENTRE D’AIDE',
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      q: 'Comment créer un mot de passe sécurisé ?',
      a: 'Utilisez au moins 14 caractères. Combinez majuscules, minuscules, chiffres et symboles. Évitez les mots du dictionnaire, les informations personnelles et les caractères répétés. Le générateur de cette page fait tout cela automatiquement pour vous.',
    },
    {
      q: 'KeyGuard Pro est-il vraiment confidentiel ?',
      a: 'Oui. La génération et l’analyse des mots de passe se font dans votre navigateur en JavaScript, et les mots de passe que vous tapez ne sont jamais envoyés à nos serveurs. La page charge une mesure d’audience agrégée respectueuse de la vie privée, qui ne peut pas voir ce que vous saisissez. Les outils fonctionnent aussi hors ligne une fois la page chargée.',
    },
    {
      q: 'Pourquoi utiliser le générateur de mots de passe ?',
      a: 'Les humains sont mauvais pour inventer des mots de passe aléatoires. Notre outil utilise un générateur de nombres aléatoires cryptographiquement sûr (window.crypto) pour créer des mots de passe réellement imprévisibles qui résistent aux attaques par force brute.',
    },
    {
      q: 'Quelle est la précision de l’analyseur de force ?',
      a: 'Il s’appuie sur des calculs d’entropie conformes au secteur et détecte les motifs courants. Aucun estimateur n’est parfait, mais il donne des indications fiables, proches des techniques modernes de cassage.',
    },
    {
      q: 'Puis-je utiliser ces mots de passe partout ?',
      a: 'Oui — mais nous recommandons vivement un gestionnaire de mots de passe dédié (comme Bitwarden, 1Password, etc.) pour ne jamais avoir à les retenir. Utilisez un mot de passe unique pour chaque compte.',
    },
  ],

  privacyTitle: 'Politique de confidentialité',
  privacyUpdated: 'DERNIÈRE MISE À JOUR • 26 NOVEMBRE 2026',
  privacyParas: [
    '**Les mots de passe sont générés et vérifiés dans votre navigateur.** Ils ne sont pas envoyés à KeyGuard Pro et ne sont pas conservés par nous. La courte liste des mots de passe récents ne vit que dans la mémoire de cet onglet ouvert et disparaît au rechargement.',
    'La seule exception sur le site est la [vérification de fuite](/fr/breach-check.html), qui envoie les cinq premiers caractères d’une empreinte calculée localement à Have I Been Pwned et compare le résultat sur votre appareil. Cette page explique la méthode en détail.',
  ],
  privacyAnalyticsTitle: 'Mesure d’audience et publicité',
  privacyAnalyticsBody:
    'Le site charge Google Analytics pour des statistiques agrégées et Google AdSense pour la publicité. Google et ses partenaires peuvent utiliser des cookies pour diffuser des annonces d’après vos visites précédentes sur ce site ou sur d’autres. Ces services ne reçoivent pas ce que vous saisissez dans les outils.',
  privacyOptOut:
    'Vous pouvez refuser la publicité personnalisée dans les [paramètres des annonces Google](https://adssettings.google.com). La [politique de confidentialité](/fr/privacy-policy.html) et la [politique relative aux cookies](/fr/cookies.html) traitent du consentement, des cookies et des demandes de suppression.',
  privacyFooterDate: 'Dernière mise à jour : 26 novembre 2026.',
  close: 'Fermer',

  supportLabel: 'ASSISTANCE',
  contactTitle: 'Contact',
  contactSub: 'KeyGuard Pro est géré par Kent Williams, le courriel est donc le moyen le plus rapide de le joindre.',
  contactLead: 'Questions, signalements de bugs, corrections et demandes liées à la confidentialité ou à la publicité :',
  contactReply:
    'Nous visons une réponse sous deux jours ouvrés. N’envoyez jamais un vrai mot de passe : nous n’en avons pas besoin pour aider et nous ne pouvons pas en récupérer un, car le site ne le conserve pas.',
  contactNoForm:
    'Cette page n’a pas de formulaire de contact : rien de ce que vous écrivez ici n’est collecté. La [politique de confidentialité](/fr/privacy-policy.html) explique comment les données sont traitées.',

  footerBlurb: 'Des outils de mots de passe gratuits, privés et côté navigateur. Conçus pour vous protéger.',
  footerAbout: 'À propos',
  footerFaq: 'FAQ',
  footerContact: 'Contact',
  footerPrivacy: 'Politique de confidentialité',
  footerCookie: 'Politique relative aux cookies',
  footerTerms: 'Conditions',
  footerSummary: 'Résumé confidentialité',
  copyright: 'Tous droits réservés.',
  footerBestPractice:
    '**Bonnes pratiques de cybersécurité :** utilisez un gestionnaire de mots de passe. Ne réutilisez jamais un mot de passe d’un site à l’autre. Activez la double authentification partout où c’est possible. Un mot de passe long et unique est votre première ligne de défense contre la prise de contrôle de comptes.',

  strengthNoPassword: 'Aucun mot de passe',
  strengthExcellent: 'Excellent',
  strengthStrong: 'Fort',
  strengthGood: 'Bon',
  strengthFair: 'Moyen',
  strengthVeryWeak: 'Très faible',

  enterPassword: 'Saisissez un mot de passe à analyser',
  fbLength: 'Utilisez au moins 12 caractères pour plus de sécurité',
  fbUpper: 'Ajoutez des majuscules',
  fbLower: 'Ajoutez des minuscules',
  fbNumber: 'Incluez des chiffres',
  fbSymbol: 'Ajoutez des symboles pour plus d’entropie',
  fbRepeated: 'Évitez les caractères répétés comme « aaa »',
  fbSequential: 'Évitez les séquences (abc, 123)',
  fbDictionary: 'Évitez les mots courants du dictionnaire',
  fbExcellent: 'Excellent mot de passe ! Pensez à un gestionnaire de mots de passe',
  fbStrong: 'Mot de passe fort — bien joué !',

  crackInstant: 'Instantané',
  crackMinute: '< 1 minute',
  crackMinutes: (n) => `${n} minutes`,
  crackHours: (n) => `${n} heures`,
  crackDays: (n) => `${n} jours`,
  crackYears: (n) => `${n} ans`,
  crackCenturies: 'Des siècles',
};

const pt: Strings = {
  tagline: 'SEGURO • PRIVADO',
  navGenerator: 'Gerador',
  navChecker: 'Análise de força',
  navAbout: 'Sobre',
  navFaq: 'Perguntas frequentes',
  navContact: 'Contato',
  navPrivacy: 'Privacidade',
  ctaGenerate: 'Gerar senha',
  mobilePrivacy: 'Política de privacidade',
  mobileGenerate: 'Gerar senha segura',
  menuLabel: 'Menu',
  langLabel: 'Idioma',

  heroBadge: '100% NO SEU NAVEGADOR • AS SENHAS NÃO SAEM DELE',
  heroTitle1: 'Gere senhas.',
  heroTitle2: 'Fique protegido.',
  heroSub:
    'Gerador e analisador de senhas de nível profissional. Tudo roda localmente no seu navegador — as senhas que você gera ou analisa nunca são enviadas para nós.',
  heroStart: 'Começar a gerar',
  heroCheck: 'Analisar a força da senha',
  heroCrypto: 'Usa',

  tool1: 'FERRAMENTA 01',
  genTitle: 'Gerador de senhas',
  genBadge: 'CRIPTO SEGURO',
  showPassword: 'Mostrar senha',
  hidePassword: 'Ocultar senha',
  copy: 'COPIAR',
  copied: '✓ COPIADA',
  strengthLabel: 'FORÇA DA SENHA',
  crackTimeLine: (time, bits) => `TEMPO DE QUEBRA: ${time} • ${bits} BITS DE ENTROPIA`,
  lengthLabel: 'COMPRIMENTO DA SENHA',
  chars: 'CARACTERES',
  typesLabel: 'TIPOS DE CARACTERE',
  typeUpper: 'Maiúsculas (A–Z)',
  typeLower: 'Minúsculas (a–z)',
  typeNumbers: 'Números (0–9)',
  typeSymbols: 'Símbolos (!@#$)',
  excludeTitle: 'Excluir caracteres parecidos',
  excludeDesc: 'Remove i, l, 1, L, o, 0 e O para evitar confusão',
  generateBtn: 'GERAR NOVA SENHA',
  generateHint: 'Pressione Cmd/Ctrl + G para gerar de novo',
  recent: 'GERADAS RECENTEMENTE',

  tool2: 'FERRAMENTA 02',
  checkTitle: 'Análise de força',
  checkSub: 'Análise instantânea em tempo real. Sua senha nunca é enviada para lugar nenhum.',
  checkPlaceholder: 'Digite uma senha de teste, não uma que você use...',
  checkWarning:
    'Teste com uma senha inventada. Nunca digite em um site, inclusive neste, uma senha que você ainda usa. O resultado é uma estimativa educativa, não uma garantia de segurança.',
  estimateNote:
    'Entropia e tempo de quebra são estimativas aproximadas, apenas para fins educativos. Elas supõem um ataque rápido offline e não podem saber se uma senha vazou.',
  navPassphrase: 'Gerador de frases',
  navBreach: 'Verificar vazamento',
  adLabel: 'Publicidade',
  checkAria: 'Senha a analisar',
  hide: 'OCULTAR',
  show: 'MOSTRAR',
  estCrack: 'TEMPO DE QUEBRA ESTIMADO',
  entropy: 'ENTROPIA',
  bits: 'bits',
  variety: 'VARIEDADE DE CARACTERES',
  recommendations: 'RECOMENDAÇÕES',
  emptyState: 'Digite uma senha acima para ver uma análise detalhada',

  guideLabel: 'GUIA',
  guideTitle: 'Como aproveitar ao máximo estas ferramentas',
  guideParas: [
    'Comece pelo gerador acima. Um comprimento de 16 caracteres com os quatro tipos selecionados é uma escolha sensata para a maioria das contas, e 20 ou mais valem o comprimento extra para e-mail, banco e tudo que possa redefinir suas outras contas. Se você precisa digitar a senha em vez de deixar um gerenciador preenchê-la, use o [gerador de frases secretas](/pt/passphrase-generator.html): seis palavras aleatórias são mais fáceis de lembrar e quase tão fortes quanto uma sequência aleatória de doze caracteres.',
    'Copie a senha direto para um gerenciador de senhas, e não para uma nota, um documento ou uma mensagem para você mesmo. Como o KeyGuard Pro não guarda o que gera, o botão de copiar é a única passagem: ao fechar a aba, a senha desaparece, a menos que você a tenha salvado em algum lugar. Limpe a área de transferência depois, se outras pessoas usam o aparelho.',
    'O analisador de força serve para senhas que você já tem. Ele conta os tipos de caractere presentes, estima a entropia a partir do comprimento e do tamanho do conjunto de caracteres e depois aplica penalidades para palavras comuns, caracteres repetidos e sequências como abc ou 123. O tempo de quebra mostrado ao lado da nota supõe um ataque offline rápido a dez bilhões de tentativas por segundo, então trate-o como uma orientação aproximada e não como uma promessa. Uma senha longa feita de palavras previsíveis pode pontuar mais do que merece, e é por isso que o site também oferece a [verificação de vazamento](/pt/breach-check.html): ela diz se uma senha que você já usa apareceu em dados vazados, sem nunca enviar a senha para lugar nenhum.',
    'Se quiser o raciocínio por trás disso, os [guias de segurança de senhas](/pt/guides.html) tratam de [entropia](/pt/guides/password-entropy-explained.html), [frases secretas](/pt/guides/passphrases-vs-random-passwords.html), [gerenciadores de senhas](/pt/guides/password-managers-explained.html), [autenticação em dois fatores](/pt/guides/two-factor-authentication-setup.html) e do que fazer [depois de um vazamento de dados](/pt/guides/what-to-do-after-a-data-breach.html). As [perguntas frequentes](/pt/faq.html) respondem às dúvidas curtas, incluindo se o gerador é realmente aleatório e se é seguro digitar uma senha no analisador.',
    'Um limite que vale dizer com clareza: nenhuma nota de força pode dizer se uma conta específica será comprometida. Ela não vê o armazenamento do site, o seu aparelho nem as pessoas ao seu redor. O que ela pode fazer é ajudar você a evitar as fraquezas que os atacantes tentam primeiro e a combinar uma senha longa e única com um segundo fator em todo lugar onde um serviço o oferece.',
  ],

  missionLabel: 'NOSSA MISSÃO',
  aboutTitle: 'Sobre o KeyGuard Pro',
  aboutParas: [
    'O KeyGuard Pro existe para fazer das senhas fortes a escolha fácil. As ferramentas são gratuitas, rodam no seu navegador e não exigem conta, o que significa que não há perfil a construir nem nada para se cadastrar.',
    'Ele é mantido por Kent Williams, que escreve os guias e responde aos e-mails. A [página Sobre](/pt/about.html) explica como as ferramentas funcionam e como o conteúdo é mantido atualizado.',
    'Cada senha que você gera e cada análise de força acontecem inteiramente no seu navegador. Nunca vemos, guardamos ou transmitimos suas senhas — nem mesmo para nossos servidores.',
    'Feito para usuários do dia a dia, jornalistas, desenvolvedores e profissionais que exigem o mais alto padrão de segurança no lado do cliente.',
  ],

  faqLabel: 'CENTRAL DE AJUDA',
  faqTitle: 'Perguntas frequentes',
  faq: [
    {
      q: 'Como crio uma senha segura?',
      a: 'Use no mínimo 14 caracteres. Combine maiúsculas, minúsculas, números e símbolos. Evite palavras de dicionário, informações pessoais e caracteres repetidos. O gerador desta página faz tudo isso por você automaticamente.',
    },
    {
      q: 'O KeyGuard Pro é realmente privado?',
      a: 'Sim. A geração e a análise das senhas acontecem no seu navegador com JavaScript, e as senhas que você digita nunca são enviadas aos nossos servidores. A página carrega estatísticas agregadas que respeitam a privacidade e que não conseguem ver o que você digita. As ferramentas também funcionam sem internet depois que a página carrega.',
    },
    {
      q: 'Por que devo usar o gerador de senhas?',
      a: 'As pessoas são ruins em criar senhas aleatórias. Nossa ferramenta usa geração de números aleatórios criptograficamente segura (window.crypto) para criar senhas realmente imprevisíveis que resistem a ataques de força bruta.',
    },
    {
      q: 'Qual é a precisão do analisador de força?',
      a: 'Ele usa cálculos de entropia padrão do setor e detecta padrões comuns. Nenhum estimador é perfeito, mas ele dá uma orientação confiável que se aproxima bastante das técnicas modernas de quebra de senhas.',
    },
    {
      q: 'Posso usar estas senhas em tudo?',
      a: 'Sim — mas recomendamos fortemente usar um gerenciador de senhas dedicado (como Bitwarden, 1Password etc.) para nunca precisar lembrá-las. Use uma senha diferente para cada conta.',
    },
  ],

  privacyTitle: 'Política de privacidade',
  privacyUpdated: 'ÚLTIMA ATUALIZAÇÃO • 26 DE NOVEMBRO DE 2026',
  privacyParas: [
    '**As senhas são geradas e analisadas no seu navegador.** Elas não são enviadas ao KeyGuard Pro e não são guardadas por nós. A pequena lista de senhas recentes existe apenas na memória desta aba aberta e desaparece quando você recarrega.',
    'A única exceção no site é a [verificação de vazamento](/pt/breach-check.html), que envia os cinco primeiros caracteres de um hash calculado localmente ao Have I Been Pwned e compara o resultado no seu aparelho. Essa página explica o método em detalhe.',
  ],
  privacyAnalyticsTitle: 'Análise e publicidade',
  privacyAnalyticsBody:
    'O site carrega o Google Analytics para estatísticas agregadas de páginas e o Google AdSense para publicidade. O Google e seus parceiros podem usar cookies para exibir anúncios com base nas suas visitas anteriores a este ou a outros sites. Esses serviços não recebem o que você digita nas ferramentas.',
  privacyOptOut:
    'Você pode desativar a publicidade personalizada nas [configurações de anúncios do Google](https://adssettings.google.com). A [Política de privacidade](/pt/privacy-policy.html) completa e a [Política de cookies](/pt/cookies.html) tratam de consentimento, cookies e pedidos de exclusão.',
  privacyFooterDate: 'Última atualização: 26 de novembro de 2026.',
  close: 'Fechar',

  supportLabel: 'SUPORTE',
  contactTitle: 'Contato',
  contactSub: 'O KeyGuard Pro é mantido por Kent Williams, então o e-mail é a forma mais rápida de falar com ele.',
  contactLead: 'Dúvidas, relatos de bugs, correções e pedidos sobre privacidade ou publicidade:',
  contactReply:
    'Pretendemos responder em até dois dias úteis. Nunca envie uma senha real: não precisamos dela para ajudar e não conseguimos recuperar senha alguma, porque o site não a guarda.',
  contactNoForm:
    'Esta página não tem formulário de contato, então nada do que você escreve é coletado aqui. A [Política de privacidade](/pt/privacy-policy.html) explica como os dados são tratados.',

  footerBlurb: 'Ferramentas de senhas gratuitas, privadas e no seu navegador. Feitas para proteger você.',
  footerAbout: 'Sobre',
  footerFaq: 'Perguntas frequentes',
  footerContact: 'Contato',
  footerPrivacy: 'Política de privacidade',
  footerCookie: 'Política de cookies',
  footerTerms: 'Termos',
  footerSummary: 'Resumo de privacidade',
  copyright: 'Todos os direitos reservados.',
  footerBestPractice:
    '**Boas práticas de cibersegurança:** use um gerenciador de senhas. Nunca reutilize senhas entre sites. Ative a autenticação em dois fatores sempre que possível. Uma senha forte e única é sua primeira linha de defesa contra a tomada de contas.',

  strengthNoPassword: 'Sem senha',
  strengthExcellent: 'Excelente',
  strengthStrong: 'Forte',
  strengthGood: 'Boa',
  strengthFair: 'Razoável',
  strengthVeryWeak: 'Muito fraca',

  enterPassword: 'Digite uma senha para analisar',
  fbLength: 'Use pelo menos 12 caracteres para mais segurança',
  fbUpper: 'Adicione letras maiúsculas',
  fbLower: 'Adicione letras minúsculas',
  fbNumber: 'Inclua números',
  fbSymbol: 'Adicione símbolos para mais entropia',
  fbRepeated: 'Evite caracteres repetidos como “aaa”',
  fbSequential: 'Evite sequências (abc, 123)',
  fbDictionary: 'Evite palavras comuns de dicionário',
  fbExcellent: 'Senha excelente! Considere usar um gerenciador de senhas',
  fbStrong: 'Senha forte — bom trabalho!',

  crackInstant: 'Imediato',
  crackMinute: '< 1 minuto',
  crackMinutes: (n) => `${n} minutos`,
  crackHours: (n) => `${n} horas`,
  crackDays: (n) => `${n} dias`,
  crackYears: (n) => `${n} anos`,
  crackCenturies: 'Séculos',
};

export const STRINGS: Record<Lang, Strings> = { en, es, de, nl, fr, pt };

/** Turns "text with [a link](/path)" into React nodes, so links survive translation. */
export function rich(text: string): React.ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return React.createElement(
        'a',
        { key: i, href: link[2], className: 'text-emerald-700 underline' },
        link[1]
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return React.createElement('strong', { key: i }, bold[1]);
    return part;
  });
}
