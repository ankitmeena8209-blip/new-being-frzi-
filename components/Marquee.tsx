const ITEMS = [
  "BUILDING IN SILENCE",
  "LOUD WHEN IT SHIPS",
  "BEING FRZI",
  "LINKSY",
  "FRZI LABS",
  "FRZIPROMPTS",
  "ITHINK",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-hairline bg-white/35 py-3"
    >
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 whitespace-nowrap font-display text-sm tracking-wide text-inkSoft"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-signal/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
