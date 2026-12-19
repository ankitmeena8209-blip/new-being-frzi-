"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Database, Palette, Sparkles, Terminal } from "lucide-react";

const TOOLS = [
  {
    id: "next",
    icon: Terminal,
    name: "Next.js 14",
    detail: "React Server Components and App Router.",
    command: "npm run build",
    output: "Routes ready. Pages static where they can be.",
    level: 82,
  },
  {
    id: "motion",
    icon: Sparkles,
    name: "Framer Motion",
    detail: "Spring motion, scroll effects and small interactions.",
    command: "motion check",
    output: "Calm movement. Reduced motion respected.",
    level: 78,
  },
  {
    id: "tailwind",
    icon: Palette,
    name: "Tailwind CSS",
    detail: "A small design token system in paper, ink and grey.",
    command: "tokens list",
    output: "paper, ink, hairline, muted brick.",
    level: 85,
  },
  {
    id: "data",
    icon: Database,
    name: "Prisma and SQL",
    detail: "Type safe data models when a project needs a database.",
    command: "schema check",
    output: "Models typed. Queries kept simple.",
    level: 66,
  },
];

export default function Stack() {
  const [activeId, setActiveId] = useState("next");
  const [typed, setTyped] = useState("");
  const active = TOOLS.find((tool) => tool.id === activeId) ?? TOOLS[0]!;
  const ActiveIcon = active.icon;

  useEffect(() => {
    setTyped("");
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTyped(active.command.slice(0, i));
      if (i >= active.command.length) window.clearInterval(timer);
    }, 42);
    return () => window.clearInterval(timer);
  }, [active.command]);

  return (
    <section id="stack" className="relative scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          002 &middot; Stack
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl leading-[0.98] sm:text-5xl">
          What&apos;s under the hood.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.05fr]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {TOOLS.map((tool) => {
              const Icon = tool.icon;
              const selected = tool.id === activeId;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveId(tool.id)}
                  aria-pressed={selected}
                  className={`min-h-11 rounded-3xl border p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 ${
                    selected
                      ? "border-ink bg-ink text-paper"
                      : "border-hairline bg-white/60 text-ink"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      selected ? "bg-paper text-ink" : "bg-ink text-paper"
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="mt-4 block font-display text-sm">{tool.name}</span>
                  <span
                    className={`mt-1.5 block text-xs leading-relaxed ${
                      selected ? "text-paper/65" : "text-muted"
                    }`}
                  >
                    {tool.detail}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-[26px] border border-ink bg-ink text-paper shadow-[0_26px_50px_-34px_rgba(10,10,10,0.7)]"
          >
            <div className="flex items-center justify-between border-b border-paper/10 px-5 py-3.5">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-paper/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
              </div>
              <p className="font-mono text-[9px] uppercase tracking-widest2 text-paper/45">
                frzi terminal
              </p>
            </div>

            <div className="p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-ink">
                  <ActiveIcon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl leading-none">{active.name}</h3>
                  <p className="mt-1 text-xs text-paper/55">{active.detail}</p>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-paper/10 bg-white/[0.04] p-4 font-mono text-xs leading-relaxed sm:text-sm">
                <p>
                  <span className="text-paper/40">$ </span>
                  {typed}
                  <span className="terminal-caret" aria-hidden="true" />
                </p>
                <p className="mt-2 text-paper/55">{active.output}</p>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest2 text-paper/45">
                  <span>Comfort level</span>
                  <span>{active.level}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper/10">
                  <motion.div
                    key={active.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${active.level}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-paper/80"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="/work"
            className="group flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 font-mono text-xs uppercase tracking-widest2 text-paper shadow-md transition-transform hover:-translate-y-0.5"
          >
            Explore Work
            <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
