import React, { useState, useEffect, useCallback, useRef } from 'react';
import { STRINGS, getLang, rich, type Strings } from './i18n';
import { SITE_LOCALES, GUIDE_LINKS, homeLocales } from './site-locales';

// Types
interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar: boolean;
}

interface StrengthResult {
  score: number;
  label: string;
  color: string;
  crackTime: string;
  entropy: number;
  feedback: string[];
  variety: {
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
  };
}

interface GeneratedHistory {
  password: string;
  timestamp: string;
}

// Adsterra 300x250 banner. The box keeps a fixed 300x250 size so a late ad
// cannot push the tools above or the guide below. The script markup is put
// inside the box on mount because React does not run <script> tags in JSX;
// each script is then rebuilt so the browser fetches and runs the banner.
const AD_SCRIPT = `<script>
  atOptions = {
    'key' : '3f5b6bf454bc990fe26b396357743a96',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bicea.org/22/3f5b6bf454bc990fe26b396357743a96"></script>`;

const AdSlot: React.FC<{ label: string }> = ({ label }) => {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    box.innerHTML = AD_SCRIPT;
    box.querySelectorAll('script').forEach((old) => {
      const fresh = document.createElement('script');
      Array.from(old.attributes).forEach((attr) => fresh.setAttribute(attr.name, attr.value));
      fresh.text = old.text;
      old.replaceWith(fresh);
    });

    return () => {
      box.innerHTML = '';
    };
  }, []);

  return (
    <aside className="ad-slot" aria-label={label}>
      <span className="ad-slot-label">{label}</span>
      <div className="ad-slot-box" ref={boxRef} data-ad-slot="below-tools" />
    </aside>
  );
};

const KeyGuardPro: React.FC = () => {
  const lang = getLang();
  const t: Strings = STRINGS[lang];

  // Navigation state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('generator');
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Generator State
  const [password, setPassword] = useState('');
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: false,
  });
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [history, setHistory] = useState<GeneratedHistory[]>([]);

  // Strength Checker State
  const [checkPassword, setCheckPassword] = useState('');
  const [showCheckPassword, setShowCheckPassword] = useState(false);
  const [analysis, setAnalysis] = useState<StrengthResult | null>(null);

  // Password Character Sets
  const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
  const NUMBERS = '0123456789';
  const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
  const SIMILAR_CHARS = 'iIl1Lo0O';

  // Generate secure password using Web Crypto API
  const generatePassword = useCallback((): string => {
    let charset = '';
    
    if (options.uppercase) charset += UPPERCASE;
    if (options.lowercase) charset += LOWERCASE;
    if (options.numbers) charset += NUMBERS;
    if (options.symbols) charset += SYMBOLS;

    if (!charset) {
      charset = LOWERCASE + NUMBERS; // fallback
    }

    if (options.excludeSimilar) {
      charset = charset
        .split('')
        .filter((char) => !SIMILAR_CHARS.includes(char))
        .join('');
    }

    if (charset.length === 0) {
      charset = 'abcdefghjkmnpqrstuvwxyz23456789'; // safe fallback
    }

    // Use cryptographically secure random values
    const array = new Uint32Array(options.length);
    window.crypto.getRandomValues(array);

    let result = '';
    for (let i = 0; i < options.length; i++) {
      result += charset[array[i] % charset.length];
    }

    return result;
  }, [options]);

  // Calculate password strength
  const calculateStrength = (pwd: string): StrengthResult => {
    if (!pwd) {
      return {
        score: 0,
        label: t.strengthNoPassword,
        color: '#475569',
        crackTime: '—',
        entropy: 0,
        feedback: [t.enterPassword],
        variety: { uppercase: false, lowercase: false, numbers: false, symbols: false },
      };
    }

    const len = pwd.length;

    // Detect character variety
    const hasUpper = /[A-Z]/.test(pwd);
    const hasLower = /[a-z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

    const varietyCount = [hasUpper, hasLower, hasNumber, hasSymbol].filter(Boolean).length;

    // Calculate character set size
    let charsetSize = 0;
    if (hasUpper) charsetSize += 26;
    if (hasLower) charsetSize += 26;
    if (hasNumber) charsetSize += 10;
    if (hasSymbol) charsetSize += 32;

    // Estimate entropy (bits)
    const entropy = len * Math.log2(Math.max(charsetSize, 1));

    // Base score from length and variety
    let score = Math.min(100, Math.floor(entropy / 1.28));

    // Penalties
    if (len < 8) score = Math.min(score, 20);
    if (len < 10) score = Math.min(score, 35);
    if (!hasUpper || !hasLower) score -= 15;
    if (!hasNumber) score -= 10;
    if (!hasSymbol && len < 14) score -= 12;

    // Check for common patterns
    const lowerPwd = pwd.toLowerCase();
    const commonPatterns = ['password', '123456', 'qwerty', 'letmein', 'admin', 'welcome', 'iloveyou', 'abc123'];
    let patternPenalty = 0;
    commonPatterns.forEach((pattern) => {
      if (lowerPwd.includes(pattern)) patternPenalty += 20;
    });

    // Repeated characters
    const repeated = /(.)\1{2,}/.test(pwd);
    if (repeated) score -= 18;

    // Sequential characters
    const sequential = /(abc|bcd|cde|def|123|234|345|456|789|890)/i.test(pwd);
    if (sequential) score -= 15;

    score = Math.max(5, Math.min(100, Math.floor(score - patternPenalty)));

    // Determine label + color
    let label = t.strengthVeryWeak;
    let color = '#b91c1c';

    if (score >= 85) { label = t.strengthExcellent; color = '#047857'; }
    else if (score >= 70) { label = t.strengthStrong; color = '#15803d'; }
    else if (score >= 50) { label = t.strengthGood; color = '#a16207'; }
    else if (score >= 30) { label = t.strengthFair; color = '#c2410c'; }

    // Crack time estimation (very conservative)
    const guessesPerSecond = 1e10; // 10 billion guesses/sec (offline, GPU cluster)
    const combinations = Math.pow(2, entropy);
    const seconds = combinations / guessesPerSecond;
    
    let crackTime = '';
    if (seconds < 1) crackTime = t.crackInstant;
    else if (seconds < 60) crackTime = t.crackMinute;
    else if (seconds < 3600) crackTime = t.crackMinutes(Math.floor(seconds / 60));
    else if (seconds < 86400) crackTime = t.crackHours(Math.floor(seconds / 3600));
    else if (seconds < 31536000) crackTime = t.crackDays(Math.floor(seconds / 86400));
    else if (seconds < 315360000) crackTime = t.crackYears(Math.floor(seconds / 31536000));
    else crackTime = t.crackCenturies;

    // Generate feedback
    const feedback: string[] = [];
    if (len < 12) feedback.push(t.fbLength);
    if (!hasUpper) feedback.push(t.fbUpper);
    if (!hasLower) feedback.push(t.fbLower);
    if (!hasNumber) feedback.push(t.fbNumber);
    if (!hasSymbol) feedback.push(t.fbSymbol);
    if (repeated) feedback.push(t.fbRepeated);
    if (sequential) feedback.push(t.fbSequential);
    if (patternPenalty > 0) feedback.push(t.fbDictionary);
    if (len >= 14 && varietyCount >= 3 && score >= 70) {
      feedback.push(t.fbExcellent);
    }
    if (feedback.length === 0) feedback.push(t.fbStrong);

    return {
      score,
      label,
      color,
      crackTime,
      entropy: Math.floor(entropy),
      feedback,
      variety: { uppercase: hasUpper, lowercase: hasLower, numbers: hasNumber, symbols: hasSymbol },
    };
  };

  // Update generator password when options change
  const updateGeneratedPassword = useCallback(() => {
    const newPassword = generatePassword();
    setPassword(newPassword);
  }, [generatePassword]);

  // Generate initial password + real-time updates
  useEffect(() => {
    updateGeneratedPassword();
  }, [updateGeneratedPassword]);

  // Real-time analysis for strength checker
  useEffect(() => {
    if (checkPassword.length > 0) {
      setAnalysis(calculateStrength(checkPassword));
    } else {
      setAnalysis(null);
    }
  }, [checkPassword]);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition - bodyRect - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  // Copy password to clipboard
  const copyToClipboard = async (text: string, fromHistory = false) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      
      // Add to history if it's a fresh generated password
      if (!fromHistory) {
        const newHistory: GeneratedHistory = {
          password: text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setHistory(prev => [newHistory, ...prev.slice(0, 4)]);
      }
      
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      // Fallback copy
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  // Update options
  const updateOption = (key: keyof PasswordOptions, value: boolean | number) => {
    setOptions(prev => {
      const newOptions = { ...prev, [key]: value };
      
      // Ensure at least one character type is selected
      const types = ['uppercase', 'lowercase', 'numbers', 'symbols'];
      const selected = types.filter(t => newOptions[t as keyof PasswordOptions] as boolean);
      
      if (selected.length === 0) {
        // Force lowercase if none selected
        if (key !== 'lowercase') newOptions.lowercase = true;
      }
      return newOptions;
    });
  };

  // Length change (slider + input)
  const handleLengthChange = (value: number) => {
    const clamped = Math.max(8, Math.min(64, value));
    updateOption('length', clamped);
  };

  // Strength indicator for generator (live)
  const generatorStrength = calculateStrength(password);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPrivacy(false);
        setMobileMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        scrollToSection('generator');
        updateGeneratedPassword();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [updateGeneratedPassword]);

  // Navigation items
  // Static pages that exist in both languages keep the visitor in their language.
  // Beginning of the current locale, without the trailing slash: "" for
  // English, "/es" or "/de" for a translated home.
  const currentLocale = SITE_LOCALES.find((locale) => locale.code === lang) ?? SITE_LOCALES[0];
  const localeBase = currentLocale.path === '/' ? '' : currentLocale.path.replace(/\/$/, '');
  const pageHref = (href: string) => `${localeBase}${href}`;

  // Both language pickers (desktop header and mobile drawer) use this.
  const changeLanguage = (code: string) => {
    const next = homeLocales().find((locale) => locale.code === code);
    if (next) window.location.href = `${next.path}?lang=${next.code}`;
  };

  const navItems = [
    { label: t.navGenerator, id: 'generator' },
    { label: t.navChecker, id: 'checker' },
    { label: t.navAbout, id: 'about' },
    { label: t.navFaq, id: 'faq' },
    { label: t.navContact, id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 max-[359px]:px-3 sm:px-6">
          <div className="flex items-center justify-between gap-3 sm:gap-4 h-20">
            {/* Logo */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="flex items-center gap-3 max-[359px]:gap-2 cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 max-[359px]:w-9 max-[359px]:h-9 rounded-xl bg-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V9a4 4 0 00-8 0v4" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-xl max-[359px]:text-base sm:text-2xl tracking-tighter whitespace-nowrap">KeyGuard Pro</div>
                <div className="text-[10px] text-emerald-700 -mt-1 font-medium tracking-[2px]">{t.tagline}</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-x-4 flex-wrap whitespace-nowrap text-sm font-medium">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors hover:text-emerald-700 ${activeSection === item.id ? 'text-emerald-700' : 'text-slate-600'}`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={pageHref('/guides.html')}
                className="text-slate-600 hover:text-emerald-700 transition-colors"
              >
                {GUIDE_LINKS[lang]?.heading ?? 'Guides'}
              </a>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <button 
                onClick={() => scrollToSection('generator')}
                className="px-5 py-2 text-sm rounded-full bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 transition font-medium text-white whitespace-nowrap"
              >
                {t.ctaGenerate}
              </button>
            </div>

            {/* Language: the page declares its own language in <html lang>, so the
                control always has two real destinations: this home and its partner. */}
            <select
              aria-label={t.langLabel}
              value={currentLocale.code}
              onChange={(e) => changeLanguage(e.target.value)}
              className="lang-select hidden md:block shrink-0 bg-white border border-slate-200 hover:border-slate-400 text-slate-700 text-sm rounded-full px-3 py-1.5 focus:outline-none focus:border-emerald-600 cursor-pointer"
            >
              {homeLocales().map((locale) => (
                <option key={locale.code} value={locale.code} lang={locale.htmlLang}>
                  {locale.name}
                </option>
              ))}
            </select>

            {/* Mobile language picker + menu button: the picker stays visible
                next to the button so the language choice needs no extra tap. */}
            <div className="flex items-center gap-2 md:hidden">
              <select
                aria-label={t.langLabel}
                value={currentLocale.code}
                onChange={(e) => changeLanguage(e.target.value)}
                className="lang-select shrink-0 max-w-[6.5em] max-[399px]:max-w-[6.2em] max-[359px]:max-w-[5.2em] min-h-[44px] bg-white border border-slate-200 hover:border-slate-400 text-slate-700 text-base rounded-lg px-2 py-2 focus:outline-none focus:border-emerald-600 cursor-pointer"
              >
                {homeLocales().map((locale) => (
                  <option key={locale.code} value={locale.code} lang={locale.htmlLang}>
                    {locale.name}
                  </option>
                ))}
              </select>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="p-2.5"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-200 py-4 px-1">
              <div className="flex flex-col gap-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left px-4 py-3 text-base hover:bg-slate-100 rounded-lg transition"
                  >
                    {item.label}
                  </button>
                ))}
                <a href={pageHref('/passphrase-generator.html')} className="px-4 py-3 text-base hover:bg-slate-100 rounded-lg">
                  {t.navPassphrase}
                </a>
                <a href={pageHref('/breach-check.html')} className="px-4 py-3 text-base hover:bg-slate-100 rounded-lg">
                  {t.navBreach}
                </a>
                <a href={pageHref('/guides.html')} className="px-4 py-3 text-base hover:bg-slate-100 rounded-lg">
                  {GUIDE_LINKS[lang]?.heading ?? 'Guides'}
                </a>
                <button onClick={() => setShowPrivacy(true)} className="text-left px-4 py-3 text-base text-slate-600 hover:bg-slate-100 rounded-lg">
                  {t.mobilePrivacy}
                </button>
                <button 
                  onClick={() => scrollToSection('generator')} 
                  className="mt-3 mx-4 py-3 rounded-full bg-emerald-700 text-center text-sm font-medium"
                >
                  {t.mobileGenerate}
                </button>

                {/* Language picker: the header one is hidden on the narrowest
                    screens, so the same choice lives here. */}
                <label htmlFor="mobile-lang" className="px-4 pt-5 pb-1 text-xs uppercase tracking-widest text-slate-600">
                  {t.langLabel}
                </label>
                <select
                  id="mobile-lang"
                  value={currentLocale.code}
                  onChange={(e) => changeLanguage(e.target.value)}
                  className="mx-4 bg-white border border-slate-200 text-slate-700 text-base rounded-lg px-3 py-3 focus:outline-none focus:border-emerald-600 cursor-pointer"
                >
                  {homeLocales().map((locale) => (
                    <option key={locale.code} value={locale.code} lang={locale.htmlLang}>
                      {locale.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs tracking-widest text-emerald-700 mb-6">
          {t.heroBadge}
        </div>
        <h1 className="text-[clamp(2rem,12.5vw,3.6rem)] sm:text-6xl md:text-7xl font-semibold tracking-tighter leading-none mb-4">
          {t.heroTitle1}<br />{t.heroTitle2}
        </h1>
        <p className="max-w-xl mx-auto text-xl text-slate-600 mb-9">
          {t.heroSub}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => scrollToSection('generator')}
            className="px-8 py-4 bg-emerald-700 text-white rounded-2xl font-semibold text-lg hover:bg-emerald-800 active:scale-[0.985] transition flex items-center justify-center gap-3"
          >
            {t.heroStart} <span className="text-xl">→</span>
          </button>
          <button 
            onClick={() => scrollToSection('checker')}
            className="px-8 py-4 border border-slate-300 hover:border-slate-400 rounded-2xl font-medium text-lg transition"
          >
            {t.heroCheck}
          </button>
        </div>
        <div className="mt-6 text-xs text-slate-600">{t.heroCrypto} <span className="font-mono">window.crypto.getRandomValues()</span></div>
      </div>


      {/* CORE TOOLS SECTION */}
      <div className="max-w-7xl mx-auto px-6 pb-0">
        <div className="grid lg:grid-cols-5 gap-6">
          
          {/* PASSWORD GENERATOR — CORE TOOL 1 */}
          <div id="generator" className="lg:col-span-3 min-w-0 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm">
            <div className="flex items-start justify-between mb-8">
              <div className="max-[359px]:min-w-0">
                <div className="uppercase tracking-[3px] text-xs font-semibold text-emerald-700 mb-1">{t.tool1}</div>
                <h2 className="text-2xl sm:text-4xl max-[359px]:text-xl max-[359px]:hyphens-auto font-semibold tracking-tighter break-words">{t.genTitle}</h2>
              </div>
              <div className="hidden md:block px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 font-medium self-start mt-1">
                {t.genBadge}
              </div>
            </div>

            {/* Password Display */}
            <div className="relative mb-8">
              <div className="bg-slate-50 border border-slate-300 rounded-2xl p-6 pr-6 md:pr-48 font-mono text-xl sm:text-2xl md:text-3xl tracking-[2px] md:tracking-[3px] break-all min-h-[92px] flex items-center justify-between select-all">
                {showPassword ? (
                  password || '••••••••••••••••'
                ) : (
                  <span className="text-slate-600">••••••••••••••••••••••••••••••</span>
                )}
              </div>
              
              <div className="mt-3 flex items-center gap-1.5 md:mt-0 md:absolute md:top-4 md:right-4">
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-600 hover:text-slate-900 transition"
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
                
                <button 
                  onClick={() => copyToClipboard(password)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${copied ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'}`}
                >
                  {copied ? (
                    <>{t.copied}</>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 16v-4m4 4v4m4-8v8m4-4v-4m-16 8h16a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2" /></svg>
                      {t.copy}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Strength Indicator (Generator) */}
            <div className="mb-8">
              <div className="flex justify-between items-center text-xs mb-2 px-1">
                <span className="text-slate-600">{t.strengthLabel}</span>
                <span style={{ color: generatorStrength.color }} className="font-semibold tracking-wider">
                  {generatorStrength.label} — {generatorStrength.score}%
                </span>
              </div>
              <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-300" 
                  style={{ width: `${generatorStrength.score}%`, backgroundColor: generatorStrength.color }}
                />
              </div>
              <div className="text-xs text-emerald-700 mt-1.5 px-1 tracking-wide font-mono">
                {t.crackTimeLine(generatorStrength.crackTime, generatorStrength.entropy)}
              </div>
              <div className="text-[11px] text-slate-600 mt-1 px-1 leading-relaxed">{t.estimateNote}</div>
            </div>

            {/* Controls */}
            <div className="space-y-7">
              {/* Length Slider */}
              <div>
                <div className="flex items-center justify-between mb-3 max-[359px]:flex-wrap max-[359px]:gap-2">
                  <label className="text-sm font-medium text-slate-700">{t.lengthLabel}</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={options.length}
                      onChange={(e) => handleLengthChange(parseInt(e.target.value) || 8)}
                      className="w-16 bg-slate-50 text-center border border-slate-300 text-lg font-mono rounded-xl py-1 focus:outline-none focus:border-emerald-600"
                      min="8" max="64"
                    />
                    <span className="font-mono text-xs text-slate-600">{t.chars}</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="8" 
                  max="64" 
                  value={options.length} 
                  onChange={(e) => handleLengthChange(parseInt(e.target.value))}
                  className="w-full accent-emerald-700" 
                />
                <div className="flex justify-between text-xs text-slate-600 mt-1 px-0.5 font-mono">
                  <div>8</div><div>64</div>
                </div>
              </div>

              {/* Character Type Checkboxes */}
              <div>
                <div className="text-sm font-medium text-slate-700 mb-3">{t.typesLabel}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: 'uppercase' as const, label: t.typeUpper, desc: 'ABC' },
                    { key: 'lowercase' as const, label: t.typeLower, desc: 'abc' },
                    { key: 'numbers' as const, label: t.typeNumbers, desc: '123' },
                    { key: 'symbols' as const, label: t.typeSymbols, desc: '@#$' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl px-5 py-3.5 cursor-pointer transition group">
                      <input
                        type="checkbox"
                        checked={options[item.key]}
                        onChange={(e) => updateOption(item.key, e.target.checked)}
                        className="w-4 h-4 accent-emerald-700 rounded"
                      />
                      <div className="flex-1">
                        <div className="text-sm">{item.label}</div>
                        <div className="text-[10px] font-mono text-slate-600">{item.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Advanced Options */}
              <div>
                <label className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl px-5 py-4 cursor-pointer transition">
                  <input
                    type="checkbox"
                    checked={options.excludeSimilar}
                    onChange={(e) => updateOption('excludeSimilar', e.target.checked)}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{t.excludeTitle}</div>
                    <div className="text-xs text-slate-600">{t.excludeDesc}</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Generate Button */}
            <button 
              onClick={updateGeneratedPassword}
              className="mt-8 w-full py-4 text-lg font-semibold bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 transition rounded-2xl text-white flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7-7 7m-4 0l7-7-7-7" /></svg>
              {t.generateBtn}
            </button>
            <div className="text-center text-[10px] text-slate-600 mt-3">{t.generateHint}</div>

            {/* History */}
            {history.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="text-xs uppercase tracking-widest text-slate-600 mb-3 px-1">{t.recent}</div>
                <div className="space-y-1.5">
                  {history.map((item, index) => (
                    <div key={index} className="flex items-center justify-between px-4 py-2 bg-slate-50 rounded-xl text-sm font-mono group">
                      <span className="truncate pr-4 text-emerald-700">{item.password}</span>
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span>{item.timestamp}</span>
                        <button 
                          onClick={() => copyToClipboard(item.password, true)} 
                          className="opacity-60 hover:opacity-100 px-2 py-1 transition hover:text-emerald-700"
                        >
                          {t.copy}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* PASSWORD STRENGTH CHECKER — CORE TOOL 2 */}
          <div id="checker" className="lg:col-span-2 min-w-0 bg-white border border-slate-200 rounded-3xl p-8 md:p-9 flex flex-col shadow-sm">
            <div className="mb-7">
              <div className="uppercase tracking-[3px] text-xs font-semibold text-emerald-700 mb-1">{t.tool2}</div>
              <h2 className="text-3xl font-semibold tracking-tighter">{t.checkTitle}</h2>
              <p className="text-slate-600 text-sm mt-1">{t.checkSub}</p>
            </div>

            {/* Input Field */}
            <div className="relative mb-5">
              <input
                type={showCheckPassword ? "text" : "password"}
                value={checkPassword}
                onChange={(e) => setCheckPassword(e.target.value)}
                placeholder={t.checkPlaceholder}
                className="w-full bg-slate-50 border border-slate-300 focus:border-emerald-600 placeholder:text-slate-600 text-lg rounded-2xl py-4 pl-5 pr-24 sm:pr-16 font-mono focus:outline-none transition"
                aria-label={t.checkAria}
              />
              <button
                onClick={() => setShowCheckPassword(!showCheckPassword)}
                className="absolute right-3 top-4 text-slate-600 hover:text-slate-900 p-1"
                aria-label={t.checkAria}
              >
                {showCheckPassword ? t.hide : t.show}
              </button>
            </div>

            <p className="text-[11px] leading-relaxed text-amber-700 mb-5 px-1">{t.checkWarning}</p>

            {/* Analysis Results */}
            {analysis ? (
              <div className="flex-1 flex flex-col">
                {/* Score Bar */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-between mb-2 px-0.5">
                    <div>
                      <span className="text-5xl font-semibold tabular-nums tracking-tighter" style={{ color: analysis.color }}>
                        {analysis.score}
                      </span>
                      <span className="text-lg text-slate-600">/100</span>
                    </div>
                    <div style={{ color: analysis.color }} className="font-semibold text-xl tracking-tight">{analysis.label}</div>
                  </div>
                  <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-2.5 rounded-full transition-all" style={{ width: `${analysis.score}%`, backgroundColor: analysis.color }} />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mb-6">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4">
                    <div className="text-xs text-slate-600">{t.estCrack}</div>
                    <div className="font-semibold text-2xl text-emerald-700 tracking-tight mt-px break-words">{analysis.crackTime}</div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4">
                    <div className="text-xs text-slate-600">{t.entropy}</div>
                    <div className="font-semibold text-2xl text-emerald-700 tracking-tight mt-px break-words">{analysis.entropy} <span className="text-sm">{t.bits}</span></div>
                  </div>
                </div>

                {/* Character Variety */}
                <div className="mb-5">
                  <div className="text-xs font-medium tracking-widest text-slate-600 mb-2.5 px-1">{t.variety}</div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { label: 'A-Z', active: analysis.variety.uppercase },
                      { label: 'a-z', active: analysis.variety.lowercase },
                      { label: '0-9', active: analysis.variety.numbers },
                      { label: 'SYM', active: analysis.variety.symbols },
                    ].map((v, idx) => (
                      <div key={idx} className={`rounded-xl py-[9px] text-xs font-medium border ${v.active ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                        {v.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Feedback */}
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-slate-600 mb-2 px-1">{t.recommendations}</div>
                  <ul className="space-y-[5px] text-sm">
                    {analysis.feedback.map((fb, i) => (
                      <li key={i} className="flex items-start gap-2 px-1 text-slate-700">
                        <span className="mt-1.5 block w-1 h-1 rounded-full bg-emerald-600 flex-shrink-0"></span>
                        <span>{fb}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
                <div className="w-14 h-14 mb-4 rounded-2xl border border-slate-200 flex items-center justify-center">
                  <svg className="w-7 h-7 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 8.944 11.922" />
                  </svg>
                </div>
                <p className="text-slate-600 max-w-[220px]">{t.emptyState}</p>
              </div>
            )}
          </div>
        </div>
      </div>


      {/* Ad slot below the tools: centred 300x250 box, 24px clear above and below. */}
      <div className="max-w-7xl mx-auto px-6">
        <AdSlot label={t.adLabel} />
      </div>

      {/* HOW TO USE / CONTENT */}
      <div className="max-w-4xl mx-auto px-6 py-14 border-t border-slate-200">
        <div className="text-center mb-8">
          <div className="text-emerald-700 font-medium tracking-[3px] text-sm mb-3">{t.guideLabel}</div>
          <h2 className="text-3xl tracking-tight font-semibold">{t.guideTitle}</h2>
        </div>
        <div className="text-slate-700 space-y-4 leading-relaxed">
          {t.guideParas.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <div id="about" className="max-w-4xl mx-auto px-6 py-14 border-t border-slate-200">
        <div className="text-center mb-8">
          <div className="text-emerald-700 font-medium tracking-[3px] text-sm mb-3">{t.missionLabel}</div>
          <h2 className="text-4xl tracking-tight font-semibold">{t.aboutTitle}</h2>
        </div>
        <div className="max-w-2xl mx-auto text-lg text-slate-700 space-y-6 leading-relaxed text-center">
          {t.aboutParas.map((p, i) => (
            <p key={i} className={i === t.aboutParas.length - 1 ? "text-sm text-slate-600 pt-1" : undefined}>{rich(p)}</p>
          ))}
        </div>
      </div>

      {/* FAQ SECTION */}
      <div id="faq" className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-14">
          <div className="text-center mb-10">
            <div className="uppercase tracking-[2px] text-xs text-emerald-700 mb-1">{t.faqLabel}</div>
            <h3 className="font-semibold text-4xl tracking-tight">{t.faqTitle}</h3>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {t.faq.map((faq, index) => (
              <details key={index} className="group bg-white border border-slate-200 rounded-2xl px-6 py-1 open:py-4 transition">
                <summary className="cursor-pointer list-none py-4 font-medium flex justify-between items-center text-lg">
                  {faq.q}
                  <span className="text-emerald-700 group-open:rotate-45 transition text-3xl leading-none font-light">+</span>
                </summary>
                <div className="pb-4 pr-9 text-slate-700 text-[15px] leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* PRIVACY POLICY MODAL */}
      {showPrivacy && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setShowPrivacy(false)}>
          <div 
            className="bg-white border border-slate-300 max-w-2xl w-full rounded-3xl p-8 md:p-10 max-h-[85vh] overflow-y-auto" 
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-3xl font-semibold tracking-tight">{t.privacyTitle}</h3>
                <p className="text-emerald-700 text-xs tracking-[2px] mt-1">{t.privacyUpdated}</p>
              </div>
              <button onClick={() => setShowPrivacy(false)} className="text-4xl text-slate-600 hover:text-slate-900 leading-none">&times;</button>
            </div>

            <div className="text-sm leading-relaxed text-slate-700 space-y-5">
              <p>{rich(t.privacyParas[0])}</p>

              <p>{rich(t.privacyParas[1])}</p>

              <div>
                <div className="font-semibold text-slate-900 mb-1">{t.privacyAnalyticsTitle}</div>
                <p>{t.privacyAnalyticsBody}</p>
              </div>

              <p>{rich(t.privacyOptOut)}</p>

              <p className="text-xs text-slate-600 pt-3">{t.privacyFooterDate}</p>
            </div>

            <button onClick={() => setShowPrivacy(false)} className="mt-8 w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-sm font-medium text-slate-900">{t.close}</button>
          </div>
        </div>
      )}

      {/* CONTACT SECTION */}
      <div id="contact" className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-9">
          <div className="text-emerald-700 text-sm tracking-[2px] mb-1">{t.supportLabel}</div>
          <h3 className="font-semibold text-4xl tracking-tight">{t.contactTitle}</h3>
          <p className="text-slate-600 mt-2">{t.contactSub}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 text-center shadow-sm">
          <p className="text-slate-700 mb-3">{t.contactLead}</p>
          <a href="mailto:keyguard-pro@outlook.com" className="text-emerald-700 text-lg font-medium underline break-all max-[359px]:[word-break:normal] max-[359px]:[overflow-wrap:break-word]">keyguard-<wbr />pro@<wbr />outlook.com</a>
          <p className="text-slate-600 text-sm mt-5 max-w-xl mx-auto">{t.contactReply}</p>
          <p className="text-slate-600 text-xs mt-4 max-w-xl mx-auto">{rich(t.contactNoForm)}</p>
        </div>
      </div>



      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-9">
          <div className="grid md:grid-cols-2 gap-y-10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center">
                  <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V9a4 4 0 00-8 0v4" /></svg>
                </div>
                <span className="font-semibold tracking-tight text-xl">KeyGuard Pro</span>
              </div>
              <p className="text-sm text-slate-600 max-w-xs">{t.footerBlurb}</p>
            </div>

            <div className="flex flex-col md:items-end text-sm">
              {GUIDE_LINKS[lang] && (
                <div className="mb-4 md:text-right">
                  <div className="text-xs uppercase tracking-wider text-slate-600 mb-1">{GUIDE_LINKS[lang].heading}</div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-slate-600 md:justify-end max-w-md">
                    {GUIDE_LINKS[lang].links.map((guide) => (
                      <a
                        key={guide.href}
                        href={guide.english ? guide.href : pageHref(guide.href)}
                        hrefLang={guide.english ? 'en' : undefined}
                        className="hover:text-slate-900"
                      >
                        {guide.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-slate-600">
                <a href={pageHref('/passphrase-generator.html')} className="hover:text-slate-900">{t.navPassphrase}</a>
                <a href={pageHref('/breach-check.html')} className="hover:text-slate-900">{t.navBreach}</a>
                <a href={pageHref('/about.html')} className="hover:text-slate-900">{t.footerAbout}</a>
                <a href={pageHref('/faq.html')} className="hover:text-slate-900">{t.footerFaq}</a>
                <a href={pageHref('/contact.html')} className="hover:text-slate-900">{t.footerContact}</a>
                <a href={pageHref('/privacy-policy.html')} className="hover:text-slate-900">{t.footerPrivacy}</a>
                <a href={pageHref('/cookies.html')} className="hover:text-slate-900">{t.footerCookie}</a>
                <a href={pageHref('/terms.html')} className="hover:text-slate-900">{t.footerTerms}</a>
                <button onClick={() => setShowPrivacy(true)} className="hover:text-slate-900">{t.footerSummary}</button>
              </div>
              <div className="mt-auto pt-6 md:pt-8 text-xs text-slate-600">© {new Date().getFullYear()} KeyGuard Pro. {t.copyright}</div>
            </div>
          </div>

          {/* Educational Footer Block — SEO + Value */}
          <div className="mt-12 pt-7 border-t border-slate-200 text-xs leading-relaxed text-slate-600 max-w-3xl">
            {rich(t.footerBestPractice)}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default KeyGuardPro;
