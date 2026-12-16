import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ParallaxHero } from './components/ParallaxHero';
import { LayerStackSection } from './components/LayerStackSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { RidgeMistSection } from './components/RidgeMistSection';
import { PanoramaSection } from './components/PanoramaSection';
import { ReserveModal } from './components/ReserveModal';

export function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (reserveOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [reserveOpen]);

  const handleNavigate = (target: string) => {
    const el = document.querySelector(target);
    if (el instanceof HTMLElement) {
      lenisRef.current?.scrollTo(el, { duration: 1.4 });
    }
  };

  return (
    <>
      <Preloader />
      <Navbar onOpenReserve={() => setReserveOpen(true)} onNavigate={handleNavigate} />

      <main>
        <ParallaxHero />
        <LayerStackSection />
        <ArchitectureSection />
        <RidgeMistSection />
        <PanoramaSection onOpenReserve={() => setReserveOpen(true)} />
      </main>

      <footer className="py-9 bg-[#040706] border-t border-white/10">
        <div className="w-[min(1240px,90vw)] mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="font-serif text-lg tracking-[0.28em]">HAVEN</div>
          <div className="font-mono text-xs tracking-[0.14em] text-[#f4f0e8]/60">
            HIMALAYAN ALPINE SANCTUARY · 2,840M
          </div>
          <div className="font-mono text-xs tracking-[0.14em] text-[#f4f0e8]/60">
            © 2026 HAVEN RETREATS
          </div>
        </div>
      </footer>

      <ReserveModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}

export default App;

