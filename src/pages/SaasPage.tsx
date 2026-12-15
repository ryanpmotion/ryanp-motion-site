import { FormEvent, useEffect, useState } from 'react';
import { VideoCard } from '../components/VideoCard';
import { CONTACT_EMAIL, saasVideos } from '../data/portfolios';
import { copyToClipboard } from '../utils/clipboard';

const processSteps = [
  {
    label: '01 · Drop your URL',
    body: "Send your site and what you're announcing. No discovery call required.",
  },
  {
    label: '02 · Concept & build',
    body: 'I write the beat sheet, code the UI/3D motion in Remotion, and design the sound.',
  },
  {
    label: '03 · Review & ship',
    body: 'Review frame-by-frame on Frame.io (2 revisions included) and get launch-ready files in 3–5 days.',
  },
];

const scopeDeliverables = [
  {
    label: 'Format',
    value: '20–30s 16:9 widescreen master (4K / 1080p) ready for X, LinkedIn & your homepage',
  },
  {
    label: 'Audio',
    value: 'Sound-driven (licensed music + tactile SFX) or human voiceover',
  },
  {
    label: 'Terms',
    value: '50% upfront, 50% on delivery · Optional 9:16 vertical cut (+$150)',
  },
];

const addonFeatures = [
  'Vertical re-framing for X, Reels & TikTok',
  'Custom kinetic typography',
  'Same 3–5 day delivery',
  'Optimized mobile audio mix',
];

const faqs = [
  {
    q: 'How much of my time does this take?',
    a: "About 2 minutes. Send your URL and what you're launching; I handle the script, UI motion, and sound.",
  },
  {
    q: 'Do I need to record footage?',
    a: 'No. I rebuild and animate your UI cleanly in code, or polish any screen recording you already have.',
  },
  {
    q: 'How does payment work?',
    a: '50% upfront to start, 50% once you approve the final cut on Frame.io.',
  },
];

export function SaasPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [productUrl, setProductUrl] = useState('');
  const [email, setEmail] = useState('');
  const [launchDetails, setLaunchDetails] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    document.title = 'RyanP Motion — Launch videos built like software.';
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitStatus === 'submitting') return;
    setSubmitStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/xwlbblzr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          productUrl: productUrl.trim(),
          email: email.trim(),
          launchDetails: launchDetails.trim(),
          _gotcha: gotcha,
          _subject: 'New B2B Trailer Inquiry — RyanP Motion',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setProductUrl('');
        setEmail('');
        setLaunchDetails('');
        setGotcha('');
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5E0] bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#141413] transition-opacity hover:opacity-80"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#141413] text-white">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M1.5 9.5C3.2 9.5 3.8 4.5 6 4.5C8.2 4.5 8.8 9.5 10.5 9.5C11.6 9.5 12.1 7.2 12.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>RyanP Motion</span>
          </a>

          <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-7">
            <a
              href="#work"
              className="text-[13.5px] font-medium text-[#57534E] transition-colors hover:text-[#141413]"
            >
              Work
            </a>
            <a
              href="#pricing"
              className="text-[13.5px] font-medium text-[#57534E] transition-colors hover:text-[#141413]"
            >
              Pricing
            </a>
            <a
              href="#contact"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#141413] px-4 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Get a Concept
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1160px] px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-3 py-1 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E]">
              B2B SAAS &amp; AI LAUNCH TRAILERS
            </div>
            <h1 className="mt-5 text-[clamp(38px,5.8vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#141413]">
              Launch videos built like software.
            </h1>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.6] text-[#57534E] sm:text-[18px]">
              20–30s code-rendered product trailers in Remotion &amp; Three.js. Delivered in 3–5 days.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#141413] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              >
                Start a Project — $500 →
              </a>
              <a
                href="#work"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#E7E5E0] bg-white px-6 text-[14px] font-medium text-[#141413] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors hover:border-[#D6D3CD] hover:bg-[#F3F2EE]"
              >
                ▷ Watch Work
              </a>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E5E0] pb-4">
            <h2 className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#57534E]">
              Selected Work
            </h2>
            <span className="rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-3 py-1 font-mono-meta text-[11px] text-[#57534E]">
              Hover to preview · Click for sound
            </span>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2">
            {saasVideos.map((item) => (
              <VideoCard
                key={item.slug}
                item={item}
                isActive={activeSlug === item.slug}
                onActivate={setActiveSlug}
                accent="charcoal"
              />
            ))}
          </div>
        </section>

        {/* Process Strip */}
        <section id="process" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="mb-6 border-b border-[#E7E5E0] pb-4">
            <h2 className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#57534E]">
              Process
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {processSteps.map((step) => (
              <div
                key={step.label}
                className="card-surface flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <span className="inline-flex w-fit items-center rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-3 py-1 font-mono-meta text-[11px] font-medium text-[#141413]">
                  {step.label}
                </span>
                <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#57534E]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Scope & Pricing */}
        <section id="pricing" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mb-8 max-w-[540px]">
            <p className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#57534E]">
              Scope &amp; Pricing
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[#141413] sm:text-[34px]">
              Flat-rate production. Zero retainers.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Card 1 */}
            <div className="card-surface flex flex-col justify-between rounded-2xl p-7 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-3 py-1 font-mono-meta text-[11px] font-medium text-[#57534E]">
                    Standalone Launch or Feature Trailer
                  </span>
                  <span className="font-mono-meta text-[11px] text-[#57534E]">
                    Turnaround: 3–5 business days
                  </span>
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-[38px] font-semibold tracking-[-0.03em] text-[#141413]">
                    $500 flat
                  </span>
                </div>

                <dl className="mt-6 space-y-4 border-t border-[#E7E5E0] pt-6">
                  {scopeDeliverables.map((item) => (
                    <div key={item.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                      <dt className="w-16 shrink-0 font-mono-meta text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#57534E]">
                        {item.label}
                      </dt>
                      <dd className="text-[14.5px] leading-[1.55] text-[#141413]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#141413] px-6 text-[13.5px] font-medium text-white transition-opacity hover:opacity-90"
                >
                  Start a Project — $500 →
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-[#E7E5E0] bg-white px-4 font-mono-meta text-[12px] text-[#57534E] transition-colors hover:border-[#D6D3CD] hover:text-[#141413]"
                >
                  {copied ? 'Copied email!' : CONTACT_EMAIL}
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card-surface flex flex-col justify-between rounded-2xl p-7 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-3 py-1 font-mono-meta text-[11px] font-medium text-[#57534E]">
                    9:16 Social Cut (Add-on)
                  </span>
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-[38px] font-semibold tracking-[-0.03em] text-[#141413]">
                    +$150
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] text-[#57534E]">
                  Paired with your 16:9 trailer for vertical social feeds.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#E7E5E0] pt-6">
                  {addonFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14.5px] text-[#141413]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3F2EE] text-[#141413]">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 6.2L4.8 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#E7E5E0] bg-[#F3F2EE] px-6 text-[13.5px] font-medium text-[#141413] transition-colors hover:border-[#D6D3CD] hover:bg-[#EAE8E2]"
                >
                  Bundle Trailer + 9:16 Cut →
                </a>
              </div>
            </div>
          </div>

          {/* Compact 3-Item FAQ Accordion */}
          <div className="mt-10 rounded-2xl border border-[#E7E5E0] bg-white divide-y divide-[#E7E5E0]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-[15px] font-medium text-[#141413] transition-colors hover:bg-[#FAF9F6]"
                  >
                    <span>{item.q}</span>
                    <span className="font-mono-meta shrink-0 text-[16px] text-[#57534E]" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 text-[14.5px] leading-[1.6] text-[#57534E]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Inquiry Form */}
        <section id="contact" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-24 sm:px-8">
          <div className="rounded-2xl border border-[#E7E5E0] bg-[#F3F1EC] p-7 sm:p-10">
            <div className="max-w-[600px]">
              <p className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#57534E]">
                Get in touch
              </p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-[#141413] sm:text-[28px]">
                Drop your URL. Get a launch trailer angle in 24 hours.
              </h2>
            </div>

            {submitStatus === 'success' ? (
              <div className="mt-6 rounded-xl border border-[#E7E5E0] bg-white p-5 text-[14.5px] font-medium text-[#141413] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
                Got it — I&apos;ll check out your product and reply within 24 hours with a visual angle.
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="productUrl" className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E]">
                    Product URL *
                  </label>
                  <input
                    id="productUrl"
                    type="text"
                    name="productUrl"
                    required
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    placeholder="https://yourproduct.com"
                    className="h-11 rounded-xl border border-[#E7E5E0] bg-white px-4 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E]">
                    Work Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@company.com"
                    className="h-11 rounded-xl border border-[#E7E5E0] bg-white px-4 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label htmlFor="launchDetails" className="font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[#57534E]">
                    What are you launching?
                  </label>
                  <textarea
                    id="launchDetails"
                    name="launchDetails"
                    rows={2}
                    value={launchDetails}
                    onChange={(e) => setLaunchDetails(e.target.value)}
                    placeholder="e.g. Product Hunt launch next week, new AI feature drop..."
                    className="rounded-xl border border-[#E7E5E0] bg-white px-4 py-3 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#141413] focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <input
                  type="hidden"
                  name="_subject"
                  value="New B2B Trailer Inquiry — RyanP Motion"
                />

                <div className="mt-1 md:col-span-2">
                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#141413] px-6 text-[13.5px] font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitStatus === 'submitting' ? 'Sending...' : 'Send Inquiry →'}
                  </button>
                </div>
              </form>
            )}

            {submitStatus === 'error' && (
              <p className="mt-3 text-[13.5px] text-red-600">
                Something went wrong sending your inquiry. Please email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium underline">
                  {CONTACT_EMAIL}
                </a>{' '}
                directly.
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-[#57534E]">
              <span>Prefer email?</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer font-mono-meta text-[12.5px] font-medium text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:decoration-[#141413]"
              >
                {copied ? `Copied ${CONTACT_EMAIL}` : CONTACT_EMAIL}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E5E0] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <p className="text-[13px] text-[#57534E]">
            © 2026 RyanP Motion · Built with Remotion &amp; Three.js
          </p>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={(e) => {
                e.preventDefault();
                void handleCopyEmail();
              }}
              className="font-mono-meta text-[13px] text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 transition-colors hover:decoration-[#141413]"
            >
              {CONTACT_EMAIL}
            </a>
            {copied && (
              <span className="rounded-full bg-[#F3F2EE] px-2.5 py-0.5 font-mono-meta text-[11px] text-[#57534E]">
                Copied
              </span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
