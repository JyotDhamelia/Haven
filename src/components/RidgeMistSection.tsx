import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STATS = [
  { value: '2,840M', label: 'ELEVATION' },
  { value: '5', label: 'PRIVATE VILLAS' },
  { value: '360°', label: 'ALPINE VISTA' },
  { value: '100%', label: 'SOLAR & SPRING' },
];

export function RidgeMistSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const mistOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const mistScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section ref={ref} id="ridge" className="relative h-[220vh] bg-[#060a08]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="/images/peaks.png"
            alt="Clear morning peaks"
            className="w-full h-full object-cover"
          />
          <motion.div
            style={{ opacity: mistOpacity, scale: mistScale }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src="/images/ridge-mist.png"
              alt="Rolling afternoon valley mist"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#060a08]/85 via-[#060a08]/45 to-[#060a08]/25" />
        </div>

        <div className="relative z-10 w-[min(1240px,90vw)] mx-auto">
          <span className="font-mono text-xs tracking-[0.26em] text-[#cfa876] block mb-4">
            03 // ATMOSPHERIC SHIFT
          </span>
          <h2 className="font-serif text-4xl md:text-7xl font-normal leading-[1.02] mb-5">
            From crisp dawn
            <br />
            to <em className="italic text-[#cfa876]">drifting cloud.</em>
          </h2>
          <p className="max-w-[48ch] text-[#f4f0e8]/80 leading-relaxed mb-12">
            As afternoon thermals rise from the valley floor, cedar mist weaves through the ridge—transforming the panorama every hour.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="p-5 rounded-2xl bg-[#060a08]/60 backdrop-blur-md border border-white/15"
              >
                <div className="font-serif text-3xl md:text-4xl text-[#cfa876] leading-none mb-1.5">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#f4f0e8]/65">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

