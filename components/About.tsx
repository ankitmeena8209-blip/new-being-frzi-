"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Brush, Code2, Smile, Wand2 } from "lucide-react";

const TIMELINE = [
  {
    year: "2020",
    tag: "Free Fire > Future",
    title: "Average guy on the internet",
    detail: "Professional time-waste specialist. Worst investment of my life.",
  },
  {
    year: "2022",
    tag: "System overhaul",
    title: "The 'inspect element' era",
    detail: "Lost the only thing that mattered. Aur uske saath khud ko bhi.",
  },
  {
    year: "2024",
    tag: "Bakchodi.exe active",
    title: "Building random stuff",
    detail: "System rebooted. Reality hit. Curiosity returned.",
  },
  {
    year: "2026",
    tag: "Live & cooking",
    title: "What's next?",
    detail: "Still reading? Go explore the rest of the page.",
  },
];

const ABILITIES = [
  { icon: Brush, label: "Design & UX", detail: "Aesthetic & modern" },
  { icon: Code2, label: "Frontend architecture", detail: "Next.js / React / TS" },
  { icon: Wand2, label: "Motion engineering", detail: "Framer Motion" },
  { icon: Smile, label: "Sarcasm & creativity", detail: "Expert level 99+" },
];

const TRAITS = ["OVERTHINKER", "BUILDER", "BAKCHOD", "SHIPPING"];
const SARCASM_LEVELS = ["Low", "Medium", "High"] as const;

export default function About() {
  const [activeYear, setActiveYear] = useState("2026");
  const [sarcasm, setSarcasm] = useState(2);

  return (
    <section id="about" className="relative scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          003 &middot; About
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-[0.98] sm:text-5xl">
          Not an expert.
          <br />
          Just someone who builds random stuff.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-inkSoft sm:text-base">
          I&apos;m Ankit... professional overthinker, part-time developer, full-time
          bakchod. Kabhi code likhta hoon, kabhi code mujhe likh deta hai.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 22, rotate: -0.6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[28px] bg-ink p-5 text-paper shadow-[0_28px_52px_-34px_rgba(10,10,10,0.75)] sm:p-6"
            aria-label="Ankit identity card"
          >
            <span
              aria-hidden="true"
              className="absolute -top-1 left-8 h-6 w-24 -rotate-3 rounded-sm bg-[#e8dfc9]/90"
            />
            <div className="flex items-start justify-between gap-4 pt-3">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest2 text-paper/45">
                  ID card
                </p>
                <p className="mt-2 font-display text-3xl leading-none">ANKIT</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-widest2 text-paper/55">
                  being_frzi
                </p>
              </div>
              <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-2xl border border-paper/15 sm:h-32 sm:w-24">
                <Image
                  src="/images/face-card.png"
                  alt="Ankit in a black suit"
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {TRAITS.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-paper/20 px-3.5 py-2 font-mono text-[9px] tracking-widest2 text-paper/85"
                >
                  {trait}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-paper/10 pt-5">
              <span aria-hidden="true" className="font-mono text-[10px] tracking-[0.42em] text-paper/35">
                |||‖|‖|||‖||‖|||
              </span>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest2 text-paper/45">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                Shipping
              </span>
            </div>
          </motion.div>

          <div className="rounded-[28px] border border-hairline bg-white/55 p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Timeline years">
              {TIMELINE.map((item) => {
                const selected = item.year === activeYear;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveYear(item.year)}
                    aria-pressed={selected}
                    className={`min-h-11 rounded-full border px-4 font-mono text-xs tracking-widest2 transition-colors ${
                      selected
                        ? "border-ink bg-ink text-paper"
                        : "border-hairline bg-paper text-inkSoft hover:border-ink/40 hover:text-ink"
                    }`}
                  >
                    {item.year}
                  </button>
                );
              })}
            </div>

            <ol className="mt-4">
              {TIMELINE.map((item) => {
                const selected = item.year === activeYear;
                return (
                  <li
                    key={item.year}
                    className={`border-t border-hairline py-5 transition-opacity first:border-t-0 ${
                      selected ? "opacity-100" : "opacity-55"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveYear(item.year)}
                      aria-pressed={selected}
                      className="flex min-h-11 w-full gap-4 text-left sm:gap-6"
                    >
                      <span className="font-mono text-xs text-muted sm:text-sm">{item.year}</span>
                      <span className="flex-1">
                        <span className="font-mono text-[9px] uppercase tracking-widest2 text-signal">
                          {item.tag}
                        </span>
                        <span className="mt-1 block font-display text-base sm:text-lg">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted sm:text-sm">
                          {item.detail}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                          selected ? "bg-signal" : "bg-hairline"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {ABILITIES.map((ability, i) => {
            const Icon = ability.icon;
            return (
              <motion.div
                key={ability.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl border border-hairline bg-white/55 p-4 text-center shadow-sm sm:p-5"
              >
                <Icon size={18} className="mx-auto text-ink" aria-hidden="true" />
                <p className="mt-2.5 font-display text-[11px] leading-tight sm:text-xs">
                  {ability.label}
                </p>
                <p className="mt-1 font-mono text-[9px] text-muted">{ability.detail}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 rounded-[28px] border border-hairline bg-white/55 p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-widest2 text-muted">
                Sarcasm meter
              </p>
              <p className="mt-1 font-display text-lg">{SARCASM_LEVELS[sarcasm]}</p>
            </div>
            <div className="flex gap-2" role="group" aria-label="Sarcasm level">
              {SARCASM_LEVELS.map((level, i) => (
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
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
            <motion.div
              animate={{ width: `${((sarcasm + 1) / 3) * 100}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-ink/75"
            />
          </div>
          <label className="mt-4 block">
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
        </div>
      </div>
    </section>
  );
}
