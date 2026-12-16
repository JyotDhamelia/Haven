import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ReserveModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReserveModal({ open, onClose }: ReserveModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[90] bg-[#040706]/80 backdrop-blur-xl grid place-items-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-[min(480px,92vw)] p-8 rounded-3xl bg-[#0c1310] border border-[#cfa876]/30 shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 text-white/60 hover:text-white grid place-items-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono text-[11px] tracking-[0.26em] text-[#cfa876] block mb-2">
              PRIVATE INQUIRY
            </span>
            <h3 className="font-serif text-3xl text-[#f4f0e8] mb-6">Reserve Your Sanctuary</h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[10px] tracking-[0.16em] text-[#cfa876]">
                  SUITE SELECTION
                </label>
                <select
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#060a08] text-[#f4f0e8] text-sm"
                >
                  <option value="ridge">The Ridge Timber Villa — 2 Guests</option>
                  <option value="pool">Infinity Terrace Pavilion — 2 Guests</option>
                  <option value="summit">Summit Two-Bedroom Residence — 4 Guests</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] tracking-[0.16em] text-[#cfa876]">
                    ARRIVAL
                  </label>
                  <input
                    type="date"
                    required
                    defaultValue="2026-12-24"
                    className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#f4f0e8] text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[10px] tracking-[0.16em] text-[#cfa876]">
                    NIGHTS
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={21}
                    defaultValue={4}
                    required
                    className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#f4f0e8] text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[10px] tracking-[0.16em] text-[#cfa876]">
                  GUEST EMAIL
                </label>
                <input
                  type="email"
                  placeholder="you@domain.com"
                  required
                  className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#f4f0e8] text-sm"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full py-3.5 rounded-full bg-[#cfa876] text-[#060a08] font-semibold text-sm tracking-wide cursor-pointer"
              >
                Confirm Availability Request
              </button>

              {submitted && (
                <p className="text-center font-mono text-xs text-[#8ad6a9] tracking-wider pt-1">
                  ✓ CONCIERGE NOTIFIED — HELIPAD &amp; SUITE BRIEFING SENT.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

