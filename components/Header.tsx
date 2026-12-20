"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "Work", href: "/#work", className: "flex" },
  // Preview hid Stack on small phones and Play below tablet width so the
  // single pill nav fits; without this the pill overflows a 390px screen.
  { label: "Stack", href: "/#stack", className: "hidden min-[431px]:flex" },
  { label: "About", href: "/#about", className: "flex" },
  { label: "Play", href: "/#play", className: "hidden min-[721px]:flex" },
];

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-8"
    >
      <div className="mx-auto flex w-fit max-w-full items-center gap-0.5 rounded-full border border-hairline bg-white/55 p-1.5 shadow-[0_18px_40px_-24px_rgba(10,10,10,0.45)] backdrop-blur-xl sm:gap-1">
        <a
          href="/"
          aria-label="being_frzi home"
          className="flex min-h-11 items-center rounded-full px-2.5 font-mono text-[11px] font-bold tracking-wide text-ink sm:px-4 sm:text-sm"
        >
          being_frzi
        </a>
        <nav aria-label="Main navigation" className="flex items-center gap-0.5 sm:gap-1">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${link.className} min-h-11 items-center rounded-full px-2 font-mono text-[10px] uppercase tracking-widest2 text-inkSoft transition-colors hover:bg-ink hover:text-paper sm:px-3.5 sm:text-xs`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#connect"
            className="flex min-h-11 items-center gap-1.5 rounded-full bg-ink py-1 pl-3 pr-1 font-mono text-[10px] uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5 sm:pl-4 sm:text-xs"
          >
            Message me
            <span className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
