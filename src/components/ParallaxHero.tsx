import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

export function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phaseLabel, setPhaseLabel] = useState('01 // EMERGING FROM CANOPY');
  const [scrollPct, setScrollPct] = useState(0);

  // Scroll-linked spring progress across a long 420vh runway
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const pct = Math.round(latest * 100);
    setScrollPct(pct);
    if (latest < 0.35) setPhaseLabel('01 // EMERGING FROM CANOPY');
    else if (latest < 0.72) setPhaseLabel('02 // APPROACHING SANCTUARY');
    else setPhaseLabel('03 // AFTERNOON VALLEY MIST');
  });

  // Dramatic multi-phase parallax transforms
  const peaksY = useTransform(smoothProgress, [0, 1], ['-6%', '6%']);
  const peaksScale = useTransform(smoothProgress, [0, 1], [1.2, 1.04]);

  const mistOpacity = useTransform(smoothProgress, [0.42, 0.95], [0, 0.7]);
  const mistScale = useTransform(smoothProgress, [0.42, 1], [1.04, 1.15]);

  const textY = useTransform(smoothProgress, [0, 0.75], ['0%', '58%']);
  const textScale = useTransform(smoothProgress, [0, 0.75], [1, 0.82]);
  const textOpacity = useTransform(smoothProgress, [0, 0.25, 0.62], [1, 0.92, 0]);

  const resortY = useTransform(smoothProgress, [0, 1], ['3%', '-16%']);
  const resortScale = useTransform(smoothProgress, [0, 1], [1.0, 1.34]);

  const canopyY = useTransform(smoothProgress, [0, 0.85], ['0%', '-36%']);
  const canopyScale = useTransform(smoothProgress, [0, 0.85], [1.0, 1.62]);
  const canopyOpacity = useTransform(smoothProgress, [0.55, 0.85], [1, 0]);

  const cueOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

  // Pointer 3D parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const ptrPeaksX = useTransform(smoothMouseX, [-1, 1], [12, -12]);
  const ptrPeaksY = useTransform(smoothMouseY, [-1, 1], [8, -8]);

  const ptrTextX = useTransform(smoothMouseX, [-1, 1], [22, -22]);
  const ptrTextY = useTransform(smoothMouseY, [-1, 1], [14, -14]);

  const ptrResortX = useTransform(smoothMouseX, [-1, 1], [34, -34]);
  const ptrResortY = useTransform(smoothMouseY, [-1, 1], [22, -22]);

  const ptrCanopyX = useTransform(smoothMouseX, [-1, 1], [58, -58]);
  const ptrCanopyY = useTransform(smoothMouseY, [-1, 1], [34, -34]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  // Atmospheric mist & golden dust motes canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.3) * 0.3,
      vy: -Math.random() * 0.24 - 0.06,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const mists = Array.from({ length: 6 }, () => ({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight * (0.28 + Math.random() * 0.42),
      rx: 250 + Math.random() * 260,
      ry: 55 + Math.random() * 55,
      vx: 0.2 + Math.random() * 0.22,
      alpha: 0.045 + Math.random() * 0.045,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const m of mists) {
        m.x += m.vx;
        if (m.x - m.rx > canvas.width) m.x = -m.rx;
        const grad = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.rx);
        grad.addColorStop(0, `rgba(240, 246, 250, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(240, 246, 250, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(m.x, m.y, m.rx, m.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = canvas.width + 10;

        ctx.fillStyle = `rgba(245, 222, 179, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={heroRef} id="hero" className="relative h-[300vh] md:h-[420vh] bg-[#0a1116]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 0: Deepest Snow-Capped Peaks */}
        <motion.div
          style={{ y: peaksY, scale: peaksScale, x: ptrPeaksX }}
          className="absolute -inset-[10%] w-[120%] h-[120%] z-[1] pointer-events-none will-change-transform"
        >
          <motion.img
            style={{ y: ptrPeaksY }}
            src="/images/peaks.png"
            alt="Snow-capped Himalayan peaks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_38%,rgba(6,10,8,0.42)_100%)]" />
        </motion.div>

        {/* Layer 1: Afternoon Valley Mist (scroll-revealed) */}
        <motion.div
          style={{ opacity: mistOpacity, scale: mistScale }}
          className="absolute -inset-[10%] w-[120%] h-[120%] z-[2] mix-blend-screen pointer-events-none will-change-transform"
        >
          <img
            src="/images/ridge-mist.png"
            alt="Misty alpine pine ridge"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Atmospheric Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
        />

        {/* Layer 2: Editorial Hero Typography (tucked behind resort & canopy) */}
        <motion.div
          style={{ y: textY, scale: textScale, opacity: textOpacity, x: ptrTextX }}
          className="absolute top-[16%] sm:top-[13%] md:top-[11%] left-1/2 -translate-x-1/2 z-[10] text-center w-[min(92vw,1100px)] pointer-events-none will-change-transform"
        >
          <motion.div style={{ y: ptrTextY }}>
            <div className="inline-flex items-center gap-2.5 sm:gap-3.5 font-mono text-[10px] sm:text-[11px] md:text-xs tracking-[0.24em] sm:tracking-[0.34em] text-[#fffcf5]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] mb-1.5">
              <span className="w-5 sm:w-8 h-px bg-[#fffcf5]/55" />
              <span>2,840M · HIMALAYAN SANCTUARY</span>
              <span className="w-5 sm:w-8 h-px bg-[#fffcf5]/55" />
            </div>
            <h1 className="font-serif text-[clamp(3.3rem,14vw,12rem)] font-medium leading-[0.88] tracking-[0.14em] sm:tracking-[0.16em] ml-[0.14em] sm:ml-[0.16em] text-[#faf7f0] drop-shadow-[0_18px_60px_rgba(8,16,20,0.45)]">
              HAVEN
            </h1>
            <p className="mt-2.5 px-4 text-xs sm:text-sm md:text-lg font-light tracking-[0.06em] sm:tracking-[0.08em] text-[#faf7f0]/90 drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
              Carved into cedar &amp; stone above the timberline.
            </p>
          </motion.div>
        </motion.div>

        {/* Layer 3: Mid-Foreground Cutout — HAVEN Villas & Infinity Pool */}
        <motion.div
          style={{ y: resortY, scale: resortScale, x: ptrResortX }}
          className="absolute -inset-[8%] w-[116%] h-[116%] z-[20] pointer-events-none will-change-transform drop-shadow-[0_25px_45px_rgba(0,0,0,0.45)]"
        >
          <motion.img
            style={{ y: ptrResortY }}
            src="/images/resort-cutout.png"
            alt="HAVEN timber and stone villas"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Layer 4: Closest Foreground Cutout — Pine Canopy & Mossy Boulders */}
        <motion.div
          style={{ y: canopyY, scale: canopyScale, opacity: canopyOpacity, x: ptrCanopyX }}
          className="absolute -inset-[8%] w-[116%] h-[116%] z-[30] pointer-events-none will-change-transform drop-shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
        >
          <motion.img
            style={{ y: ptrCanopyY }}
            src="/images/foreground-trees.png"
            alt="Foreground pine canopy and boulders"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Bottom Vignette */}
        <div className="absolute inset-x-0 bottom-0 h-[22vh] z-[35] bg-gradient-to-b from-transparent via-[#060a08]/70 to-[#060a08] pointer-events-none" />

        {/* Compact Bottom HUD */}
        <div className="absolute inset-x-0 bottom-6 z-[38] px-6 md:px-10 flex items-end justify-between pointer-events-none">
          <div className="hidden sm:flex flex-col gap-1.5 bg-[#060a08]/55 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
            <div className="font-mono text-[10px] tracking-[0.18em] text-[#cfa876]">
              {phaseLabel}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-28 h-1 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[#cfa876] transition-all duration-75"
                  style={{ width: `${scrollPct}%` }}
                />
              </div>
              <span className="font-mono text-[10px] text-white/70">{scrollPct}%</span>
            </div>
          </div>

          <motion.div
            style={{ opacity: cueOpacity }}
            className="mx-auto sm:mx-0 flex flex-col items-center gap-2"
          >
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#f4f0e8]/80">
              SCROLL TO DESCEND
            </span>
            <div className="w-px h-10 bg-white/20 overflow-hidden">
              <div className="w-full h-1/2 bg-[#cfa876] animate-scroll-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

