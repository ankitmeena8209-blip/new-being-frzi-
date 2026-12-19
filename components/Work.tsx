"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projects";

function ProjectVisual({ id }: { id: Project["id"] }) {
  if (id === "linksy") {
    return (
      <div aria-hidden="true" className="space-y-2">
        <div className="max-w-[72%] rounded-2xl rounded-bl-md border border-hairline bg-white px-3.5 py-2.5 text-xs text-inkSoft shadow-sm">
          Send the photo. View once only.
        </div>
        <div className="ml-auto max-w-[72%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-xs text-paper shadow-sm">
          Sent. It opens one time.
        </div>
        <div className="flex items-center gap-2 pt-1 font-mono text-[9px] uppercase tracking-widest2 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" />
          Online now
        </div>
      </div>
    );
  }

  if (id === "frzi-labs") {
    const cells = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
    return (
      <div aria-hidden="true" className="grid grid-cols-6 gap-1.5">
        {cells.map((cell, i) => (
          <span
            key={cell}
            className={`grid aspect-square place-items-center rounded-md border font-mono text-[10px] ${
              i === 5
                ? "border-ink bg-ink text-paper"
                : "border-hairline bg-white/80 text-inkSoft"
            }`}
          >
            {cell}
          </span>
        ))}
      </div>
    );
  }

  if (id === "friziprompts") {
    return (
      <div aria-hidden="true" className="rounded-2xl border border-hairline bg-white p-3.5 shadow-sm">
        <p className="font-mono text-[9px] uppercase tracking-widest2 text-muted">Your idea</p>
        <p className="mt-1.5 text-xs leading-relaxed text-inkSoft">
          An old street in morning light, shot like a film photo.
        </p>
        <div className="mt-3 border-t border-dashed border-hairline pt-3">
          <p className="font-mono text-[9px] uppercase tracking-widest2 text-muted">Master prompt</p>
          <div className="mt-2 space-y-1.5">
            <span className="block h-2 w-full rounded-full bg-ink/15" />
            <span className="block h-2 w-4/5 rounded-full bg-ink/15" />
            <span className="block h-2 w-3/5 rounded-full bg-signal/35" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex h-full min-h-[118px] items-center justify-center">
      <div className="relative grid h-24 w-24 place-items-center rounded-full border border-dashed border-ink/25 bg-white/70">
        <span className="font-display text-lg">iThink</span>
        <span className="absolute -right-1 top-3 h-2.5 w-2.5 rounded-full border border-hairline bg-paper" />
        <span className="absolute -left-2 bottom-4 h-2 w-2 rounded-full bg-signal/70" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5, rotate: 0 }}
      className="flex h-full flex-col rounded-[26px] border border-hairline bg-white/60 p-5 shadow-[0_22px_44px_-32px_rgba(10,10,10,0.45)] backdrop-blur-sm sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-widest2 text-muted">
            00{index + 1} &middot; {project.tag}
          </p>
          <h3 className="mt-2 font-display text-2xl leading-none">{project.name}</h3>
        </div>
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-signal/80" aria-hidden="true" />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-inkSoft">{project.description}</p>

      <div className="mt-5 flex-1 rounded-2xl border border-hairline/80 bg-paper/80 p-4">
        <ProjectVisual id={project.id} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-hairline bg-paper px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest2 text-inkSoft"
          >
            {item}
          </span>
        ))}
      </div>

      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.buttonLabel}, opens in a new tab`}
        className="group mt-6 flex min-h-12 items-center justify-between rounded-full bg-ink px-5 font-mono text-xs uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5"
      >
        {project.buttonLabel}
        <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          001 &middot; Work
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-2xl font-display text-3xl leading-[0.98] sm:text-5xl">
            Projects that are live.
            <br />
            Tap one and see.
          </h2>
          <a
            href="/work"
            className="flex min-h-11 items-center rounded-full border border-hairline bg-white/70 px-4 font-mono text-[11px] uppercase tracking-widest2 text-inkSoft transition-colors hover:bg-ink hover:text-paper"
          >
            All work
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
