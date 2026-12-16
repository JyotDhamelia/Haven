import { useState } from 'react';
import { motion } from 'framer-motion';

const HOTSPOTS = [
  {
    num: '00',
    title: 'Full Sanctuary Overview',
    desc: 'Five stepped pavilions anchored into the alpine slope.',
    caption: 'ELEVATION VIEW // 5 VILLAS · 18M INFINITY LAP POOL',
    zoom: 1,
    x: '0%',
    y: '0%',
  },
  {
    num: '01',
    title: 'Living Sedum Roofs',
    desc: 'Native moss and alpine wildflowers insulate every suite year-round.',
    caption: 'DETAIL 01 // NATIVE SEDUM & ALPINE MOSS THERMAL ROOFS',
    zoom: 1.75,
    x: '14%',
    y: '16%',
  },
  {
    num: '02',
    title: 'Geothermal Infinity Pool',
    desc: 'Heated mineral water suspended directly over the pine valley.',
    caption: 'DETAIL 02 // 18M HEATED GEOTHERMAL INFINITY EDGE',
    zoom: 1.9,
    x: '-18%',
    y: '-18%',
  },
  {
    num: '03',
    title: 'Dry-Stacked Stone Plinth',
    desc: 'Hand-quarried gneiss walls bearing the HAVEN monolith.',
    caption: 'DETAIL 03 // HAND-QUARRIED HIMALAYAN GNEISS PLINTH',
    zoom: 1.85,
    x: '16%',
    y: '-22%',
  },
];

const PINS = [
  { index: 1, top: '38%', left: '36%' },
  { index: 2, top: '72%', left: '60%' },
  { index: 3, top: '80%', left: '37%' },
];

export function ArchitectureSection() {
  const [active, setActive] = useState(0);
  const current = HOTSPOTS[active];

  return (
    <section id="architecture" className="py-28 md:py-36 bg-[#060a08] border-t border-white/10">
      <div className="w-[min(1240px,90vw)] mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-12 lg:gap-16 items-center">
        <div>
          <span className="font-mono text-xs tracking-[0.26em] text-[#cfa876] block mb-4">
            02 // THE SANCTUARY
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-normal leading-[1.05] mb-5">
            Architecture that
            <br />
            <em className="italic text-[#cfa876]">grows from rock.</em>
          </h2>
          <p className="text-[#f4f0e8]/65 leading-relaxed mb-8 max-w-[48ch]">
            Select a structural element to inspect how HAVEN&apos;s five terraced villas blend dry-stacked Himalayan stone, reclaimed cedar, and living sedum roofs.
          </p>

          <div className="flex flex-col gap-3">
            {HOTSPOTS.map((hs, idx) => (
              <button
                key={hs.num}
                onClick={() => setActive(idx)}
                className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                  active === idx
                    ? 'bg-[#cfa876]/12 border-[#cfa876]'
                    : 'bg-white/[0.025] border-white/10 hover:bg-[#cfa876]/[0.07] hover:border-[#cfa876]/40'
                }`}
              >
                <span className="font-mono text-xs text-[#cfa876] pt-1">{hs.num}</span>
                <div>
                  <h3 className="text-base font-medium text-[#f4f0e8] mb-1">{hs.title}</h3>
                  <p className="text-sm text-[#f4f0e8]/65 leading-snug">{hs.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-[radial-gradient(circle_at_50%_60%,#15221b_0%,#070b09_80%)] border border-[#cfa876]/25 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(207, 168, 118, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(207, 168, 118, 0.06) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <motion.div
            animate={{ scale: current.zoom, x: current.x, y: current.y }}
            transition={{ type: 'spring', stiffness: 70, damping: 18 }}
            className="relative w-full h-full origin-center"
          >
            <img
              src="/images/resort-cutout.png"
              alt="HAVEN architectural detail"
              className="w-full h-full object-contain"
            />
            {PINS.map((pin) => (
              <button
                key={pin.index}
                onClick={() => setActive(pin.index)}
                style={{ top: pin.top, left: pin.left }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-[1.5px] border-[#cfa876] font-mono text-xs grid place-items-center shadow-[0_0_0_6px_rgba(207,168,118,0.16)] transition-transform cursor-pointer ${
                  active === pin.index
                    ? 'bg-[#cfa876] text-[#060a08] scale-125'
                    : 'bg-[#060a08]/85 text-[#cfa876] hover:scale-115'
                }`}
              >
                {pin.index}
              </button>
            ))}
          </motion.div>

          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-5 font-mono text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] text-[#cfa876] bg-[#060a08]/80 px-2.5 sm:px-3 py-1.5 rounded-md border border-[#cfa876]/25 truncate">
            {current.caption}
          </div>
        </div>
      </div>
    </section>
  );
}

