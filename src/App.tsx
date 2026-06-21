import { About } from './components/About';
import { Approach } from './components/Approach';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { LanguageProvider } from './context/LanguageContext';
import { useReveal } from './hooks/useReveal';

function Shell() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="relative min-h-screen bg-[#f2efe8] font-['Instrument_Sans',sans-serif] text-[#131210] antialiased selection:bg-[#0b5d3b] selection:text-[#f7f4ec] overflow-x-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] mix-blend-multiply"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(19,18,16,0.035) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative z-[2]">
        <Nav />
        <main>
          <Hero />
          <About />
          <Approach />
          <Stack />
          <Projects />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}