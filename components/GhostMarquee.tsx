"use client";

function GhostRow({ reverse }: { reverse?: boolean }) {
  const phrase = "BEING FRZI · ";
  const half = phrase.repeat(3);
  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      <div
        className={`flex w-max whitespace-nowrap ${reverse ? "ghost-track-rev" : "ghost-track"}`}
      >
        {[half, half].map((text, i) => (
          <span
            key={i}
            className="text-outline block font-display text-[19vw] leading-[0.95] tracking-tight sm:text-[15vw] lg:text-[11.5vw]"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function GhostMarquee() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex select-none flex-col items-center justify-center overflow-hidden"
    >
      <GhostRow />
      <GhostRow reverse />
    </div>
  );
}
