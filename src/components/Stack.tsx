import { useLanguage } from '../context/LanguageContext';

const reveal =
  'reveal opacity-0 translate-y-4 transition-[opacity,transform] duration-700 ease-out [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none';

export function Stack() {
  const { t } = useLanguage();

  return (
    <section
      id="stack"
      className="border-t border-[#e6e0d1] py-[clamp(4rem,9vw,7rem)]"
    >
      <div className="w-full max-w-[1100px] mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <header className={`${reveal} mb-[clamp(2rem,5vw,3.5rem)] flex items-baseline gap-4`}>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] tracking-[0.05em] text-[#0b5d3b]">
            03
          </span>
          <span className="font-['JetBrains_Mono',monospace] text-[0.7rem] uppercase tracking-[0.18em] text-[#7a7368]">
            {t.ui.labels.stack}
          </span>
          <span aria-hidden="true" className="ml-2 h-px flex-1 self-center bg-[#d9d2c2]" />
        </header>

        <div
          className={`${reveal} grid gap-[clamp(2rem,4vw,3rem)] grid-cols-[repeat(auto-fit,minmax(220px,1fr))]`}
        >
          {t.stack.map((group) => (
            <div key={group.group}>
              <h3 className="mb-4 flex items-center gap-2 border-b border-[#d9d2c2] pb-3 font-['JetBrains_Mono',monospace] text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#7a7368]">
                <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-[#0b5d3b]" />
                {group.group}
              </h3>
              <ul className="flex flex-col gap-1.5 list-none">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[0.82rem] text-[#2a2723] transition-colors duration-200 hover:text-[#0b5d3b]"
                  >
                    <span aria-hidden="true" className="text-[#b5ad9e]">—</span>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}