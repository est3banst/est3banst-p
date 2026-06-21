import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="border-t border-[#e6e0d1] py-[clamp(4rem,9vw,7rem)]"
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <header className={`${reveal} mb-[clamp(2rem,5vw,3.5rem)] flex items-baseline gap-4`}>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.05em] text-[#0b5d3b]">
            01
          </span>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] uppercase tracking-[0.18em] text-[#7a7368]">
            {t.ui.labels.about}
          </span>
          <span aria-hidden="true" className="ml-2 h-px flex-1 self-center bg-[#d9d2c2]" />
        </header>

        <div className="grid grid-cols-1 gap-[clamp(2rem,5vw,4rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <dl
            className={`${reveal} flex flex-col gap-[1.2rem] font-['JetBrains_Mono',monospace] text-[0.78rem] leading-[1.7] text-[#7a7368]`}
          >
            {t.about.meta.map((row) => (
              <div key={row.label}>
                <dt className="mb-1 text-[#131210]">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className={reveal}>
            {t.about.body.map((p, i) => (
              <p
                key={i}
                className="mt-4 first:mt-0 font-['Instrument_Serif',serif] text-[clamp(1.35rem,2.3vw,1.7rem)] leading-[1.35] tracking-[-0.005em] text-[#2a2723]"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}