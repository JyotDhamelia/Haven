import { useState } from 'react';
import { motion } from 'framer-motion';

const PLANES = [
  {
    id: 'l1',
    src: '/images/peaks.png',
    alt: 'Snow Peaks Plane',
    tag: 'PLANE 01 — PEAKS (Z: -180PX)',
    zExploded: -180,
    xExploded: -42,
    opacityFlat: 1,
  },
  {
    id: 'l2',
    src: '/images/ridge-mist.png',
    alt: 'Misty Ridge Plane',
    tag: 'PLANE 02 — MISTY RIDGE (Z: -60PX)',
    zExploded: -60,
    xExploded: -14,
    opacityFlat: 0,
  },
  {
    id: 'l3',
    src: '/images/resort-cutout.png',
    alt: 'HAVEN Villas Plane',
    tag: 'PLANE 03 — SANCTUARY (Z: +60PX)',
    zExploded: 60,
    xExploded: 16,
    opacityFlat: 1,
  },
  {
    id: 'l4',
    src: '/images/foreground-trees.png',
    alt: 'Pine Canopy Plane',
    tag: 'PLANE 04 — CANOPY (Z: +180PX)',
    zExploded: 180,
    xExploded: 44,
    opacityFlat: 1,
  },
];

export function LayerStackSection() {
  const [exploded, setExploded] = useState(true);

  return (
    <section
      id="layers"
      className="relative py-28 md:py-36 bg-[radial-gradient(ellipse_at_50%_0%,#101b16_0%,#060a08_65%)] overflow-hidden"
    >
      <div className="w-[min(1240px,90vw)] mx-auto">
        <div className="text-center flex flex-col items-center">
          <span className="font-mono text-xs tracking-[0.26em] text-[#cfa876] mb-4">
            01 // SPATIAL COMPOSITION
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-normal leading-[1.05] mb-5">
            Four planes of <em className="italic text-[#cfa876]">silence</em>,
            <br />
            layered in altitude.
          </h2>
          <p className="max-w-[56ch] text-[#f4f0e8]/65 leading-relaxed">
            Toggle between the unified sanctuary panorama and an interactive 3D exploded stack of the mountain, mist, architectural, and forest planes.
          </p>

          <div className="inline-flex gap-1.5 p-1.5 rounded-full bg-white/[0.04] border border-white/10 mt-8">
            <button
              onClick={() => setExploded(true)}
              className={`px-5 py-2 rounded-full text-xs md:text-sm transition-all cursor-pointer ${
                exploded
                  ? 'bg-[#cfa876] text-[#060a08] font-semibold'
                  : 'text-[#f4f0e8]/70 hover:text-white'
              }`}
            >
              3D Exploded Stack
            </button>
            <button
              onClick={() => setExploded(false)}
              className={`px-5 py-2 rounded-full text-xs md:text-sm transition-all cursor-pointer ${
                !exploded
                  ? 'bg-[#cfa876] text-[#060a08] font-semibold'
                  : 'text-[#f4f0e8]/70 hover:text-white'
              }`}
            >
              Composite View
            </button>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 perspective-1600 flex justify-center items-center min-h-[260px] sm:min-h-[380px] md:min-h-[520px]">
          <motion.div
            animate={{
              rotateX: exploded ? 20 : 0,
              rotateY: exploded ? -20 : 0,
              scale: exploded ? 0.78 : 1,
            }}
            transition={{ type: 'spring', stiffness: 75, damping: 18 }}
            className="relative w-[min(860px,90vw)] aspect-video preserve-3d"
          >
            {PLANES.map((plane) => (
              <motion.div
                key={plane.id}
                animate={{
                  z: exploded ? plane.zExploded : 0,
                  x: exploded ? plane.xExploded : 0,
                  opacity: exploded ? (plane.id === 'l2' ? 0.88 : 1) : plane.opacityFlat,
                }}
                transition={{ type: 'spring', stiffness: 75, damping: 18 }}
                className="absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 bg-[#0a100d]/25 shadow-[0_25px_60px_rgba(0,0,0,0.55)]"
              >
                <img src={plane.src} alt={plane.alt} className="w-full h-full object-cover" />
                {exploded && (
                  <span className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-4 font-mono text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] px-2 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#060a08]/80 border border-[#cfa876]/35 text-[#cfa876]">
                    {plane.tag}
                  </span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

