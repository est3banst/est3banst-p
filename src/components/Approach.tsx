import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function Approach() {
  const { t } = useLanguage();

  return (
    <section
      id="approach"
      className="border-t border-[#e6e0d1] py-[clamp(4rem,9vw,7rem)]"
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <header className={`${reveal} mb-[clamp(2rem,5vw,3.5rem)] flex items-baseline gap-4`}>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.05em] text-[#0b5d3b]">
            02
          </span>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] uppercase tracking-[0.18em] text-[#7a7368]">
            {t.ui.labels.approach}
          </span>
          <span aria-hidden="true" className="ml-2 h-px flex-1 self-center bg-[#d9d2c2]" />
        </header>

        <ul
          className={`${reveal} grid list-none border border-[#e6e0d1] bg-[#e6e0d1] gap-px grid-cols-[repeat(auto-fit,minmax(260px,1fr))]`}
        >
          {t.approach.map((item, i) => (
            <li
              key={item.title}
              className="bg-[#f7f4ec] px-7 py-8 transition-colors duration-200 hover:bg-[#f2efe8]"
            >
              <span className="mb-4 block font-['JetBrains_Mono',monospace] text-[0.7rem] text-[#0b5d3b]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-[0.6rem] font-['Instrument_Serif',serif] text-2xl font-normal tracking-[-0.01em] text-[#131210]">
                {item.title}
              </h3>
              <p className="text-[0.92rem] leading-[1.6] text-[#7a7368]">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}