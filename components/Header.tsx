"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack", hideOnMobile: true },
  { label: "About", href: "/#about", hideOnMobile: true },
];

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
        <a
          href="/"
          aria-label="Being Frzi home"
          className="flex min-h-11 items-center rounded-full border border-hairline bg-paper/85 px-3.5 font-mono text-[11px] tracking-widest2 shadow-sm backdrop-blur-md sm:text-xs"
        >
          BEING FRZI
        </a>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 rounded-full border border-hairline bg-paper/80 p-1 shadow-sm backdrop-blur-md"
        >
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`min-h-11 items-center rounded-full px-3.5 font-mono text-[11px] uppercase tracking-widest2 text-inkSoft transition-colors hover:bg-ink hover:text-paper sm:px-4 sm:text-xs ${
                link.hideOnMobile ? "hidden sm:flex" : "flex"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#connect"
            className="flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-3.5 font-mono text-[11px] uppercase tracking-widest2 text-paper transition-transform hover:-translate-y-0.5 sm:px-4 sm:text-xs"
          >
            <MessageCircle size={14} aria-hidden="true" />
            Message
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
