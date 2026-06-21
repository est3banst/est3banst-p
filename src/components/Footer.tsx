import { profile } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const linkClass =
    'group inline-flex w-fit items-center gap-2 font-["JetBrains_Mono",monospace] text-[0.85rem] text-[#2a2723] transition-colors duration-200 hover:text-[#0b5d3b]';
  const arrowClass =
    'inline-block text-[#b5ad9e] transition-all duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#0b5d3b]';

  return (
    <footer
      id="contact"
      className="border-t border-[#e6e0d1] pt-[clamp(4rem,8vw,6rem)] pb-10"
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <div className="mb-16 grid grid-cols-1 gap-10 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:gap-12">
          <h2
            className={`${reveal} max-w-[14ch] font-['Instrument_Serif',serif] text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-[#131210]`}
          >
            {t.ui.footerCTA.before}
            <em className="italic text-[#0b5d3b]">{t.ui.footerCTA.em}</em>
            {t.ui.footerCTA.after}
            
             <a href={`mailto:${profile.email}`}
              className="border-b border-[#b5ad9e] transition-colors duration-200 hover:border-[#0b5d3b]"
            >
              {t.ui.footerCTA.link}
            </a>
          </h2>

          <div className={`${reveal} flex flex-col gap-1.5 self-end`}>
            <a href={`mailto:${profile.email}`} className={`${linkClass} break-all`}>
              <span aria-hidden="true" className={arrowClass}>↗</span>
              {profile.email}
            </a>
            
             <a href={profile.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              className={linkClass}
            >
              <span aria-hidden="true" className={arrowClass}>↗</span>
              github / {profile.handle}
            </a>
            
            <a href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className={linkClass}
            >
              <span aria-hidden="true" className={arrowClass}>↗</span>
              linkedin / {profile.handle}
            </a>
            
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3 font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.04em] text-[#b5ad9e]">
          <span>© {year} — {profile.handle}</span>
          <span>{t.ui.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}