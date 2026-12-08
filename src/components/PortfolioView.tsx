import { useCallback, useEffect, useRef, useState } from 'react';
import type { PortfolioConfig } from '../data/portfolios';
import { TypographicTicker } from './TypographicTicker';
import { VideoCard } from './VideoCard';

interface PortfolioViewProps {
  config: PortfolioConfig;
}

export function PortfolioView({ config }: PortfolioViewProps) {
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = config.pageTitle;
  }, [config.pageTitle]);

  const registerVideoRef = useCallback(
    (slug: string, el: HTMLVideoElement | null) => {
      if (el) {
        videoRefs.current.set(slug, el);
      } else {
        videoRefs.current.delete(slug);
      }
    },
    []
  );

  const handlePlayVideo = useCallback((activeSlug: string) => {
    videoRefs.current.forEach((videoEl, slug) => {
      if (slug !== activeSlug && !videoEl.paused) {
        videoEl.pause();
      }
    });
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(config.contactEmail);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const ta = document.createElement('textarea');
      ta.value = config.contactEmail;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(ta);
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${config.contactEmail}`;
    }
  };

  const gridClass =
    config.workAspect === '16/9'
      ? 'grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10';

  return (
    <div id="top" className="min-h-screen bg-black text-[var(--ink)]">
      {/* Top Navigation */}
      <header className="border-b border-[var(--line)] bg-black">
        <div className="mx-auto flex h-[58px] sm:h-[62px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-16">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-[11.5px] sm:text-[13px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[var(--ink)] transition-opacity hover:opacity-80 focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[var(--blue-soft)]"
            >
              <path
                d="M1.5 9.5C3.2 9.5 3.8 4.5 6 4.5C8.2 4.5 8.8 9.5 10.5 9.5C11.6 9.5 12.1 7.2 12.5 5.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span>RyanP Motion</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex shrink-0 items-center gap-4 sm:gap-8"
          >
            <a
              href="#work"
              className="whitespace-nowrap text-[10.5px] sm:text-[12px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
            >
              Work
            </a>
            <a
              href="#pricing"
              className="whitespace-nowrap text-[10.5px] sm:text-[12px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
            >
              Pricing
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap text-[10.5px] sm:text-[12px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
            >
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1320px] px-5 pt-20 pb-20 sm:px-10 sm:pt-28 sm:pb-24 lg:px-16 lg:pt-32 lg:pb-28">
          <div className="max-w-[780px]">
            <p className="font-mono-meta text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[var(--ink-3)]">
              {config.eyebrow}
            </p>
            <h1 className="mt-5 text-[clamp(36px,5.4vw,68px)] font-medium leading-[1.03] tracking-[-0.04em] text-[var(--ink)]">
              {config.headline}
            </h1>
            <p className="mt-6 max-w-[54ch] text-[16px] sm:text-[18px] leading-[1.6] text-[var(--ink-2)]">
              {config.subcopy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white bg-white px-5 text-[13px] font-medium tracking-[-0.01em] text-black transition-opacity hover:opacity-90 focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
              >
                Get in touch
              </a>
              <a
                href="#work"
                className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 text-[13px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors hover:border-[var(--line-hover)] hover:bg-[var(--surface-hover)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
              >
                View work &darr;
              </a>
            </div>
          </div>
        </section>

        {/* Subtle Typographic Strip */}
        <TypographicTicker items={config.tickerItems} />

        {/* Selected Work */}
        <section
          id="work"
          className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mb-10 flex items-baseline justify-between border-b border-[var(--line)] pb-4">
            <h2 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[var(--ink-3)]">
              {config.workSectionLabel}
            </h2>
            <span className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--ink-3)]">
              0{config.videos.length} Films
            </span>
          </div>

          <div className={`grid ${gridClass}`}>
            {config.videos.map((item) => (
              <VideoCard
                key={item.slug}
                item={item}
                registerRef={registerVideoRef}
                onPlayVideo={handlePlayVideo}
              />
            ))}
          </div>
        </section>

        {/* Scope & Pricing */}
        <section
          id="pricing"
          className="border-t border-[var(--line)]"
        >
          <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[var(--ink-3)]">
                  {config.pricing.sectionLabel}
                </p>
                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-[clamp(40px,4.8vw,60px)] font-medium leading-none tracking-[-0.04em] text-[var(--ink)]">
                    {config.pricing.price}
                  </span>
                  <span className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--ink-3)]">
                    {config.pricing.cadence}
                  </span>
                </div>
                <p className="mt-4 text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {config.pricing.offerTitle}
                </p>
                <p className="font-mono-meta mt-2 text-xs text-[var(--ink-3)]">
                  Turnaround: {config.pricing.turnaround}
                </p>
                <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.6] text-[var(--ink-2)]">
                  {config.pricing.summary}
                </p>
              </div>

              <div className="border-t border-[var(--line)]">
                {config.pricing.deliverables.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1.5 border-b border-[var(--line)] py-4 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
                      {row.label}
                    </span>
                    <span className="text-[15px] leading-[1.5] text-[var(--ink-2)]">
                      {row.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-[var(--line)]"
        >
          <div className="mx-auto flex max-w-[1320px] flex-col items-center px-5 py-24 text-center sm:px-10 sm:py-32 lg:px-16">
            <h2 className="text-[clamp(42px,7.5vw,108px)] font-medium leading-none tracking-[-0.045em] text-[var(--ink)]">
              Get in touch.
            </h2>

            <div className="mt-8 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-11 items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--line-hover)] hover:bg-[var(--surface-hover)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)] cursor-pointer"
              >
                <span>{config.contactEmail}</span>
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
                  {copied ? 'Copied' : 'Copy'}
                </span>
              </button>

              <a
                href={`mailto:${config.contactEmail}`}
                className="font-mono-meta text-[11px] tracking-[0.06em] text-[var(--ink-3)] transition-colors hover:text-[var(--ink-2)]"
              >
                or open in mail client &#8599;
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-[12px] text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <span>&copy; 2026 RyanP Motion</span>
          <span className="font-mono-meta text-[11px] tracking-[0.04em]">
            {config.footerMeta}
          </span>
        </div>
      </footer>
    </div>
  );
}
