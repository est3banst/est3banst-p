import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function Projects() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      className="border-t border-[#e6e0d1] py-[clamp(4rem,9vw,7rem)]"
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <header className={`${reveal} mb-[clamp(2rem,5vw,3.5rem)] flex items-baseline gap-4`}>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.05em] text-[#0b5d3b]">
            04
          </span>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] uppercase tracking-[0.18em] text-[#7a7368]">
            {t.ui.labels.projects}
          </span>
          <span aria-hidden="true" className="ml-2 h-px flex-1 self-center bg-[#d9d2c2]" />
        </header>

        <ul className={`${reveal} list-none border-t border-[#d9d2c2]`}>
          {t.projects.map((p) => {
            const external = p.href.startsWith('http');
            return (
              <li key={p.title} className="relative border-b border-[#d9d2c2]">
                
                 <a href={p.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer noopener' : undefined}
                  className="group grid items-center gap-4 py-[1.6rem] pl-0 transition-[padding] duration-300 ease-out hover:pl-4 grid-cols-[1fr_auto] sm:gap-6 sm:grid-cols-[60px_minmax(0,1fr)_auto]"
                >
                  <span className="hidden sm:inline font-['JetBrains_Mono',monospace] text-[0.72rem] text-[#b5ad9e]">
                    {p.num}
                  </span>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <h3 className="flex flex-wrap items-baseline gap-3 font-['Instrument_Serif',serif] text-[clamp(1.4rem,2.2vw,1.75rem)] font-normal leading-[1.2] tracking-[-0.01em] text-[#131210]">
                      {p.title}
                      <span className="font-['JetBrains_Mono',monospace] text-[0.72rem] font-normal text-[#b5ad9e]">
                        {p.year}
                      </span>
                    </h3>
                    <p className="max-w-[60ch] text-[0.92rem] leading-[1.55] text-[#7a7368]">
                      {p.desc}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] bg-[#0b5d3b]/10 px-2 py-0.5 font-['JetBrains_Mono',monospace] text-[0.68rem] tracking-[0.02em] text-[#7a7368]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="font-['JetBrains_Mono',monospace] text-[1.1rem] text-[#b5ad9e] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#0b5d3b]"
                  >
                    ↗
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}