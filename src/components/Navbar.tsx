import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenReserve: () => void;
  onNavigate: (target: string) => void;
}

const NAV_LINKS = [
  { label: 'The Ascent', href: '#hero', num: '01' },
  { label: 'Spatial Layers', href: '#layers', num: '02' },
  { label: 'Architecture', href: '#architecture', num: '03' },
  { label: 'The Ridge', href: '#ridge', num: '04' },
  { label: 'Arrival', href: '#panorama', num: '05' },
];

export function Navbar({ onOpenReserve, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      {/* Minimalist Top-Left Brand Mark — leaves 95%+ of sky/mountains open */}
      <div className="fixed top-5 left-5 md:top-7 md:left-8 z-50">
        <button
          onClick={() => onNavigate('#hero')}
          className="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#060a08]/35 backdrop-blur-md border border-white/10 hover:border-[#cfa876]/50 transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#cfa876] shadow-[0_0_10px_#cfa876]" />
          <span className="font-serif text-base md:text-lg tracking-[0.26em] font-semibold text-[#f4f0e8]">
            HAVEN
          </span>
        </button>
      </div>

      {/* Minimalist Top-Right Action Pill */}
      <div className="fixed top-5 right-5 md:top-7 md:right-8 z-50 flex items-center gap-2.5">
        <button
          onClick={onOpenReserve}
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#cfa876]/15 hover:bg-[#cfa876] text-[#f4f0e8] hover:text-[#060a08] backdrop-blur-md border border-[#cfa876]/45 text-xs font-medium tracking-[0.12em] uppercase transition-all cursor-pointer"
        >
          <span>Reserve</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#060a08]/40 backdrop-blur-md border border-white/15 hover:border-[#cfa876]/50 text-[#f4f0e8] text-xs font-mono tracking-[0.16em] uppercase transition-colors cursor-pointer"
        >
          {menuOpen ? <X className="w-4 h-4 text-[#cfa876]" /> : <Menu className="w-4 h-4" />}
          <span className="hidden md:inline">{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {/* Fullscreen Glassmorphic Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-[#060a08]/92 backdrop-blur-2xl flex flex-col justify-center px-6 sm:px-10 md:px-24 overflow-y-auto py-20"
          >
            <div className="max-w-3xl w-full mx-auto">
              <div className="font-mono text-[11px] sm:text-xs tracking-[0.28em] text-[#cfa876] mb-6 sm:mb-8">
                32.2432° N, 77.1892° E · 2,840M
              </div>
              <nav className="flex flex-col gap-3 sm:gap-4">
                {NAV_LINKS.map((item, idx) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleLinkClick(item.href)}
                    className="group flex items-baseline gap-4 sm:gap-5 text-left py-1.5 sm:py-2 border-b border-white/10 hover:border-[#cfa876]/50 transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#cfa876]">{item.num}</span>
                    <span className="font-serif text-3xl sm:text-4xl md:text-6xl text-[#f4f0e8] group-hover:text-[#cfa876] group-hover:translate-x-3 transition-all duration-300">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>
              <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-white/50 tracking-widest">
                  HIMALAYAN ALPINE SANCTUARY
                </span>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenReserve();
                  }}
                  className="px-6 py-3 rounded-full bg-[#cfa876] text-[#060a08] font-medium text-sm tracking-wide cursor-pointer"
                >
                  Request Private Dates
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

