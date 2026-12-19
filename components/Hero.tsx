"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import GhostMarquee from "./GhostMarquee";

const STATS = [
  { value: "4", label: "Projects shipped" },
  { value: "99+", label: "Cups of coffee" },
  { value: "∞", label: "Sarcasm & energy" },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const rawTitleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const titleY = useSpring(rawTitleY, { stiffness: 75, damping: 24, mass: 0.2 });

  return (
    <section
      ref={heroRef}
      id="hero"
      className="paper-grid relative flex min-h-dvh w-full flex-col overflow-hidden px-4 pb-10 pt-24 sm:px-8 sm:pt-28"
    >
      <GhostMarquee />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl items-start justify-between gap-3"
      >
        <div className="flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-paper/85 px-3.5 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-inkSoft sm:text-xs">
            New gen &middot; Indian dev
          </span>
        </div>
        <div className="flex min-h-11 items-center rounded-full border border-ink bg-ink px-3.5 font-mono text-[10px] uppercase tracking-widest2 text-paper sm:text-xs">
          v3.0 &middot; shipping
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto mt-4 w-full max-w-md flex-1 sm:max-w-[540px]">
        <div
          aria-hidden="true"
          className="orbit-ring absolute left-1/2 top-[7%] aspect-square w-[112%] max-w-none -translate-x-1/2 rounded-full border border-dashed border-ink/15"
        />
        <div
          aria-hidden="true"
          className="orbit-ring-reverse absolute left-1/2 top-[15%] aspect-square w-[88%] -translate-x-1/2 rounded-full border border-ink/10"
        />

        <motion.div
          style={{ y: titleY, willChange: "transform" }}
          className="pointer-events-none absolute inset-x-0 top-5 z-0 select-none text-center sm:top-2"
        >
          <motion.h1
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
              scale: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
            }}
            className="font-display text-[21vw] leading-none tracking-tight text-ink min-[480px]:text-[19vw] sm:text-[150px] lg:text-[178px]"
            style={{ textShadow: "0 18px 34px rgba(10,10,10,0.14)" }}
          >
            ANKIT
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 aspect-[4/5] w-full"
        >
          <Image
            src="/images/hero-ankit.png"
            alt="Ankit in a white t-shirt, hand raised to his lips in a shush gesture"
            fill
            priority
            sizes="(max-width: 640px) 100vw, 540px"
            className="object-contain drop-shadow-[0_28px_28px_rgba(10,10,10,0.16)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -14, rotate: -2 }}
          animate={{ opacity: 1, x: 0, rotate: -1.5 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="absolute left-0 top-[38%] z-20 max-w-[190px] rounded-2xl border border-hairline bg-white/85 px-3.5 py-3 shadow-[0_18px_36px_-24px_rgba(10,10,10,0.45)] backdrop-blur-sm sm:-left-8"
        >
          <span className="font-mono text-[10px] leading-relaxed text-inkSoft sm:text-xs">
            Shh... building in silence.
            <br />
            Loud when it ships.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 1.5 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="absolute right-0 top-[22%] z-20 hidden rounded-2xl border border-hairline bg-paper/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm min-[420px]:block sm:-right-6"
          aria-hidden="true"
        >
          <p className="font-mono text-[9px] uppercase tracking-widest2 text-muted">Now building</p>
          <p className="mt-0.5 font-display text-xs">Linksy + Frzi Labs</p>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Read about Ankit"
          initial={{ opacity: 0, y: 20, rotate: 7 }}
          whileInView={{ opacity: 1, y: 0, rotate: 3.5 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ rotate: 0, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="absolute -bottom-5 right-0 z-20 block w-28 rounded-2xl border border-hairline bg-white p-1.5 shadow-[0_24px_44px_-24px_rgba(10,10,10,0.5)] sm:-right-8 sm:w-36"
        >
          <span
            aria-hidden="true"
            className="absolute -top-2 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-3 rounded-sm bg-[#e8dfc9]/90 shadow-sm"
          />
          <span className="relative block aspect-[3/4] w-full overflow-hidden rounded-xl bg-ink">
            <Image
              src="/images/face-card.png"
              alt="Ankit in a black suit"
              fill
              sizes="150px"
              className="object-cover"
            />
          </span>
          <span className="mt-1.5 flex items-center justify-between px-1 pb-0.5">
            <span className="font-mono text-[9px] tracking-widest2 text-inkSoft">BEING FRZI</span>
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          </span>
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto mt-12 w-full max-w-2xl text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
          Ankit Meena &middot; being_frzi
        </p>
        <h2 className="mt-2 font-display text-2xl leading-tight sm:text-4xl">
          Small tools. Real links.
          <span className="scribble relative ml-2 inline-block">Shipped.</span>
        </h2>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="group flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-6 font-mono text-xs uppercase tracking-widest2 text-paper shadow-[0_18px_34px_-18px_rgba(10,10,10,0.6)] transition-transform hover:-translate-y-0.5"
          >
            Explore Work
            <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#connect"
            className="flex min-h-12 items-center gap-2.5 rounded-full border border-ink/25 bg-paper/85 px-6 font-mono text-xs uppercase tracking-widest2 text-ink backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-white"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Message Me
          </a>
        </div>

        <div className="mx-auto mt-7 flex w-full max-w-lg items-center justify-between overflow-hidden rounded-2xl bg-ink px-4 py-4 text-paper shadow-[0_24px_44px_-26px_rgba(10,10,10,0.65)] sm:px-6">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-1 flex-col items-center px-1 text-center ${
                i > 0 ? "border-l border-paper/15" : ""
              }`}
            >
              <span className="font-display text-lg sm:text-xl">{stat.value}</span>
              <span className="mt-1 font-mono text-[8.5px] uppercase leading-relaxed tracking-widest2 text-paper/60 sm:text-[10px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
