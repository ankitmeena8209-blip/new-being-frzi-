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
    <div aria-hidden="true" className="relative z-10 -my-3 overflow-hidden py-3">
      <div className="-mx-4 -rotate-1 bg-ink py-3.5 shadow-[0_24px_44px_-26px_rgba(10,10,10,0.7)]">
        <div className="marquee-track flex w-max items-center gap-8 pr-8">
          {row.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-8 whitespace-nowrap font-display text-sm tracking-wide text-paper"
            >
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
