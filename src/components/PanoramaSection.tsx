import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface PanoramaSectionProps {
  onOpenReserve: () => void;
}

export function PanoramaSection({ onOpenReserve }: PanoramaSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

  return (
    <section
      ref={ref}
      id="panorama"
      className="relative min-h-[95vh] flex items-center overflow-hidden border-t border-white/10"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute -inset-[6%] w-[112%] h-[112%] will-change-transform"
      >
        <img
          src="/images/master.png"
          alt="HAVEN complete mountain sanctuary panorama"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,10,8,0.8)_0%,rgba(6,10,8,0.45)_60%,rgba(6,10,8,0.72)_100%)]" />
      </motion.div>

      <div className="relative z-10 w-[min(1240px,90vw)] mx-auto">
        <div className="max-w-[650px]">
          <span className="font-mono text-xs tracking-[0.26em] text-[#cfa876] block mb-4">
            04 // ARRIVAL
          </span>
          <h2 className="font-serif text-4xl md:text-7xl leading-[1.04] font-normal mb-5">
            Your private horizon
            <br />
            awaits at <em className="italic text-[#cfa876]">Haven.</em>
          </h2>
          <p className="text-[#f4f0e8]/85 leading-relaxed mb-9 max-w-[48ch]">
            Limited to ten guests at a time. Helicopter transfers, private alpine guides, and wood-fired mountain gastronomy included.
          </p>
          <button
            onClick={onOpenReserve}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#cfa876] text-[#060a08] font-semibold text-sm tracking-wide shadow-[0_12px_35px_rgba(207,168,118,0.28)] hover:shadow-[0_18px_45px_rgba(207,168,118,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Request Private Dates</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

