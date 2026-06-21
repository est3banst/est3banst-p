import { profile } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function Hero() {
  const { t } = useLanguage();

  return (
    <header
      id="top"
      className="relative w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)] pt-[clamp(5rem,12vw,9rem)] pb-[clamp(4rem,8vw,6rem)]"
    >
      <div
        className={`${reveal} mb-8 flex flex-wrap items-center gap-[0.6rem] font-['JetBrains_Mono',monospace] text-[0.72rem] tracking-[0.05em] text-[#7a7368]`}
      >
        <span>{profile.handle}</span>
        <span aria-hidden="true" className="inline-block w-[18px] h-px bg-[#b5ad9e]" />
        <span>{t.role}</span>
        <span aria-hidden="true" className="inline-block w-[18px] h-px bg-[#b5ad9e]" />
        <span>{t.location}</span>
      </div>

      <h1
        className={`${reveal} [transition-delay:120ms] mb-7 max-w-[16ch] font-['Instrument_Serif',serif] font-normal text-[clamp(2.6rem,7vw,5.2rem)] leading-[1.02] tracking-[-0.02em]`}
      >
        {t.intro.headline.before}
        <em className="italic text-[#0b5d3b]">{t.intro.headline.em}</em>
        {t.intro.headline.after}
      </h1>

      <p
        className={`${reveal} [transition-delay:240ms] mb-10 max-w-[48ch] text-[clamp(1rem,1.25vw,1.1rem)] leading-[1.65] text-[#2a2723]`}
      >
        {t.intro.sub}
      </p>

      <div className={`${reveal} [transition-delay:360ms] flex flex-wrap items-center gap-4`}>
        
          <a href="#projects"
          className="group inline-flex items-center gap-[0.55rem] rounded-[2px] border border-[#131210] bg-[#131210] px-[1.1rem] py-[0.7rem] font-['JetBrains_Mono',monospace] text-[0.78rem] tracking-[0.02em] text-[#f7f4ec] transition-colors duration-200 hover:border-[#0b5d3b] hover:bg-[#0b5d3b]"
        >
          {t.ui.seeProjects}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]"
          >
            →
          </span>
        </a>
        
          <a href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-[0.55rem] rounded-[2px] border border-[#d9d2c2] bg-transparent px-[1.1rem] py-[0.7rem] font-['JetBrains_Mono',monospace] text-[0.78rem] tracking-[0.02em] text-[#2a2723] transition-colors duration-200 hover:border-[#131210] hover:text-[#131210]"
        >
          {t.ui.getInTouch}
        </a>
      </div>
    </header>
  );
}