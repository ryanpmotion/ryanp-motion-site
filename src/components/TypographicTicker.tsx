interface TypographicTickerProps {
  items: string[];
}

export function TypographicTicker({ items }: TypographicTickerProps) {
  const line = items.join(' \u00B7 ');

  return (
    <div
      aria-label="Capabilities"
      className="border-y border-[var(--line)] bg-black/80 py-3.5 select-none overflow-hidden"
    >
      <div className="ticker-mask mx-auto max-w-[1320px] overflow-hidden">
        <div className="ticker-track">
          <span className="font-mono-meta whitespace-nowrap pr-12 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[var(--ink-3)]">
            {line} &nbsp;&middot;&nbsp; {line}
          </span>
          <span
            aria-hidden="true"
            className="font-mono-meta whitespace-nowrap pr-12 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[var(--ink-3)]"
          >
            {line} &nbsp;&middot;&nbsp; {line}
          </span>
        </div>
      </div>
    </div>
  );
}
