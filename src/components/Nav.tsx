import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export function Nav() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur-md bg-[#f2efe8]/70 border-b transition-colors duration-300 ${
        scrolled ? 'border-[#e6e0d1]' : 'border-transparent'
      }`}
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)] flex items-center justify-between py-4">
        
          <a href="#top"
          aria-label={`${profile.handle} — home`}
          className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[0.85rem] font-medium tracking-[-0.01em] text-[#131210]"
        >
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rotate-45 rounded-[1px] bg-[#0b5d3b]"
          />
          {profile.handle}
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Language toggle */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-1 font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.05em]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-1 transition-colors duration-200 ${
                lang === 'en'
                  ? 'text-[#131210]'
                  : 'text-[#b5ad9e] hover:text-[#131210]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#d9d2c2]">/</span>
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`px-1 transition-colors duration-200 ${
                lang === 'es'
                  ? 'text-[#131210]'
                  : 'text-[#b5ad9e] hover:text-[#131210]'
              }`}
            >
              ES
            </button>
          </div>

          {/* Availability */}
          <div
            aria-live="polite"
            className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[0.7rem] text-[#7a7368]"
          >
            {profile.available && (
              <span
                aria-hidden="true"
                className="relative inline-block w-1.5 h-1.5 rounded-full bg-[#0b5d3b]"
              >
                <span className="absolute inset-0 rounded-full bg-[#0b5d3b] opacity-60 animate-ping motion-reduce:animate-none" />
              </span>
            )}
            <span className="hidden sm:inline">
              {profile.available ? t.ui.available : t.ui.booked}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}