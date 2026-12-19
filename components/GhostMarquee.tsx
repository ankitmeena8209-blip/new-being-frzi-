"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const ROWS = [
  "BEING FRZI",
  "BEING FRZI",
  "BEING FRZI",
  "BEING FRZI",
  "BEING FRZI",
  "BEING FRZI",
];

function GhostRow({ index }: { index: number }) {
  const { scrollY } = useScroll();
  const direction = index % 2 === 0 ? -1 : 1;
  const rawX = useTransform(scrollY, [0, 900], [0, direction * 26]);
  const x = useSpring(rawX, { stiffness: 70, damping: 26, mass: 0.2 });

  return (
    <motion.span
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ x, opacity: 0.92 - index * 0.09, willChange: "transform" }}
      className="text-outline block w-full whitespace-nowrap text-center font-display text-[12.4vw] leading-[0.92] tracking-tight min-[480px]:text-[12vw] sm:text-[10.5vw] lg:text-[8.2vw]"
    >
      BEING FRZI
    </motion.span>
  );
}

export default function GhostMarquee() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex select-none flex-col items-center justify-between overflow-hidden px-1 py-16 sm:py-20"
    >
      {ROWS.map((row, i) => (
        <GhostRow key={`${row}-${i}`} index={i} />
      ))}
    </div>
  );
}
