import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGE_PATHS = [
  '/images/peaks.png',
  '/images/ridge-mist.png',
  '/images/resort-cutout.png',
  '/images/foreground-trees.png',
  '/images/master.png',
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let loaded = 0;
    let cancelled = false;

    Promise.all(
      IMAGE_PATHS.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => {
              loaded += 1;
              if (!cancelled) setProgress(loaded / IMAGE_PATHS.length);
              resolve();
            };
            img.src = src;
          })
      )
    ).then(() => {
      if (!cancelled) {
        setTimeout(() => setDone(true), 350);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const altitude = Math.round(progress * 2840).toLocaleString('en-US');

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#060a08] grid place-items-center"
        >
          <div className="w-[min(320px,80vw)] text-center">
            <div className="font-mono text-[11px] tracking-[0.28em] text-[#cfa876] mb-3">
              ALTITUDE CALIBRATION
            </div>
            <div className="font-serif text-5xl md:text-6xl text-[#f4f0e8] leading-none mb-6">
              {altitude}
              <span className="text-xl text-[#cfa876] ml-1">M</span>
            </div>
            <div className="w-full h-px bg-white/15 overflow-hidden mb-6">
              <motion.div
                className="h-full bg-gradient-to-r from-[#3e6b52] to-[#cfa876]"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="font-serif text-sm tracking-[0.55em] text-white/60">H A V E N</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

