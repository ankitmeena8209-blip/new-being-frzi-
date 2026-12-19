"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const LEVELS = ["Low", "Medium", "High"] as const;

export default function Play() {
  const [sarcasm, setSarcasm] = useState(2);

  return (
    <section id="play" className="relative scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          004 &middot; Play
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-2">
          <h2 className="font-display text-3xl leading-[0.98] sm:text-5xl">
            Sarcasm meter.
          </h2>
          <span className="font-hand text-2xl text-signal" aria-hidden="true">
            try it, it is stuck on high
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-[28px] border border-hairline bg-white/55 p-5 shadow-sm sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-2xl">{LEVELS[sarcasm]}</p>
            <div className="flex gap-2" role="group" aria-label="Sarcasm level">
              {LEVELS.map((level, i) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSarcasm(i)}
                  aria-pressed={sarcasm === i}
                  className={`min-h-11 rounded-full border px-4 font-mono text-[10px] uppercase tracking-widest2 transition-colors ${
                    sarcasm === i
                      ? "border-ink bg-ink text-paper"
                      : "border-hairline bg-paper text-inkSoft hover:border-ink/40"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
            <motion.div
              animate={{ width: `${((sarcasm + 1) / 3) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-ink"
            />
          </div>

          <label className="mt-3 block">
            <span className="sr-only">Adjust sarcasm level</span>
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={sarcasm}
              onChange={(event) => setSarcasm(Number(event.target.value))}
              aria-label="Adjust sarcasm level"
              className="h-11 w-full accent-[#141412]"
            />
          </label>
        </motion.div>
      </div>
    </section>
  );
}
