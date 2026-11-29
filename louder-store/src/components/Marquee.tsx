const defaultItems = [
  "Drop 04 is live",
  "Free shipping over $75",
  "Sizes XS–3XL",
  "30-day returns",
  "Ships from Los Angeles",
];

export interface MarqueeProps {
  items?: string[];
}

export function Marquee({ items = defaultItems }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden bg-signal py-2.5 text-chalk" aria-hidden="true">
      <p className="sr-only">{items.join(". ")}.</p>
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 text-[11px] font-medium uppercase tracking-[0.18em]"
              >
                {item}
                <span className="h-1 w-1 bg-chalk/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
