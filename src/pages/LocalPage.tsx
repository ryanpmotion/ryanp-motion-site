import { FormEvent, useEffect, useState } from 'react';
import { VideoCard } from '../components/VideoCard';
import { CONTACT_EMAIL, localVideos } from '../data/portfolios';
import { copyToClipboard } from '../utils/clipboard';

const steps = [
  {
    num: '01',
    title: 'Send Your Link',
    body: 'Drop your website or Instagram below. No scripts, no film crews, and no shutting down your shop.',
  },
  {
    num: '02',
    title: 'We Build Your Reels',
    body: 'We turn your real work, 5-star reviews, and offers into crisp 9:16 vertical ads with custom motion graphics, voiceover, and sound design.',
  },
  {
    num: '03',
    title: 'Review & Post in 3–5 Days',
    body: 'Get clean, ready-to-post MP4s for Instagram Reels and local Meta ads—with 2 revision rounds included and zero retainers.',
  },
];

const pilotFeatures = [
  '3 Custom Local Reels & Ads',
  '5-Star Review Integration',
  'No Filming Required',
  'Done-for-you Editing & Audio',
];

export function LocalPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState('');
  const [websiteOrInstagram, setWebsiteOrInstagram] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'RyanP Motion — Scroll-stopping Reels for local businesses.';
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSampleSubmit = async (e: FormEvent) => {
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
          businessName: businessName.trim(),
          websiteOrInstagram: websiteOrInstagram.trim(),
          emailOrPhone: emailOrPhone.trim(),
          _gotcha: gotcha,
          _subject: 'New Local Sample Reel Request — RyanP Motion',
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setBusinessName('');
        setWebsiteOrInstagram('');
        setEmailOrPhone('');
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
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#141413] transition-opacity hover:opacity-80"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] text-white">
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

            <span className="hidden items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11.5px] font-medium text-[#2563EB] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              Northern Virginia
            </span>
          </div>

          <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-6">
            <a
              href="#examples"
              className="hidden text-[13.5px] font-medium text-[#57534E] transition-colors hover:text-[#141413] sm:inline-block"
            >
              Examples
            </a>
            <a
              href="#how-it-works"
              className="hidden text-[13.5px] font-medium text-[#57534E] transition-colors hover:text-[#141413] md:inline-block"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="text-[13.5px] font-medium text-[#57534E] transition-colors hover:text-[#141413]"
            >
              Pricing
            </a>
            <a
              href="#sample"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#141413] px-4 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Get a Free Sample
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-[1160px] px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 font-mono-meta text-[11px] font-medium tracking-[0.04em] text-[#2563EB]">
              Serving Alexandria, Arlington &amp; Fairfax
            </div>
            <h1 className="mt-5 text-[clamp(38px,5.6vw,62px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#141413]">
              Scroll-stopping Reels for{' '}
              <span className="text-[#2563EB]">local businesses.</span>
            </h1>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.6] text-[#57534E] sm:text-[18px]">
              We turn your real work and 5-star reviews into clean Instagram Reels &amp; Meta ads—zero filming required.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#sample"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#141413] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              >
                Request a Free Sample Reel →
              </a>
            </div>

            <p className="mt-5 font-mono-meta text-[12px] tracking-[0.02em] text-[#57534E]">
              Based in Alexandria, VA · Zero filming required · 3–5 day delivery
            </p>
          </div>
        </section>

        {/* Selected Work */}
        <section id="examples" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E5E0] pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#57534E]">
                RECENT REELS FOR LOCAL BUSINESSES
              </h2>
              <span className="rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono-meta text-[11px] font-medium text-[#2563EB]">
                9:16 · Done-For-You
              </span>
            </div>
            <span className="font-mono-meta text-[11px] text-[#78716C]">
              Hover to preview · Tap for sound
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {localVideos.map((item) => (
              <VideoCard
                key={item.slug}
                item={item}
                isActive={activeSlug === item.slug}
                onActivate={setActiveSlug}
                accent="cobalt"
              />
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mb-8 max-w-[580px]">
            <p className="font-mono-meta text-[12px] font-medium uppercase tracking-[0.08em] text-[#2563EB]">
              HOW IT WORKS
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-[#141413] sm:text-[32px]">
              From your existing photos to ready-to-run Reels.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="card-surface flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <span className="inline-flex w-fit items-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-0.5 font-mono-meta text-[12px] font-medium text-[#2563EB]">
                  {step.num}
                </span>
                <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.02em] text-[#141413]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#57534E]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-[580px] rounded-2xl border-2 border-[#2563EB] bg-white p-7 shadow-[0_4px_20px_rgba(0,0,0,0.04)] sm:p-10">
            <span className="inline-flex items-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[#2563EB]">
              PILOT PACK
            </span>

            <h2 className="mt-4 text-[28px] font-semibold tracking-[-0.03em] text-[#141413] sm:text-[32px]">
              $350 Flat — 3-Reel Local Pilot Pack
            </h2>
            <p className="mt-1.5 text-[14.5px] text-[#57534E]">
              No Retainer Required · 3–5 Day Delivery
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E7E5E0] pt-6 sm:grid-cols-2">
              {pilotFeatures.map((feat) => (
                <li key={feat} className="flex items-center gap-2.5 text-[14.5px] text-[#141413]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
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

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#sample"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#141413] px-6 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              >
                Get Your Pilot Pack →
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('3-Reel Local Pilot Pack ($350)')}`}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#E7E5E0] bg-white px-5 text-[13.5px] font-medium text-[#141413] transition-colors hover:bg-[#FAF9F6]"
              >
                Email Ryan Directly
              </a>
            </div>
          </div>
        </section>

        {/* Bottom Sample Request Box */}
        <section id="sample" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 pb-24 sm:px-8">
          <div className="rounded-2xl border border-[#E7E5E0] bg-[#F3F1EC] p-7 sm:p-10">
            <div className="max-w-[620px]">
              <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#141413] sm:text-[28px]">
                Get a free custom sample reel for your business
              </h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#57534E]">
                Send us your website or Instagram — we&apos;ll turn your existing content into a sample Reel.
              </p>
            </div>

            {submitStatus === 'success' ? (
              <div className="mt-6 rounded-xl border border-[#2563EB]/25 bg-white p-5 text-[14.5px] font-medium text-[#141413] shadow-xs">
                Got it — I&apos;ll review your page and send your sample concept within 48 hours.
              </div>
            ) : (
              <form onSubmit={handleSampleSubmit} className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                <input
                  type="text"
                  name="businessName"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your Business Name"
                  aria-label="Your Business Name"
                  className="h-11 rounded-xl border border-[#E7E5E0] bg-white px-4 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#2563EB] focus:outline-none"
                />
                <input
                  type="text"
                  name="websiteOrInstagram"
                  required
                  value={websiteOrInstagram}
                  onChange={(e) => setWebsiteOrInstagram(e.target.value)}
                  placeholder="Website or Instagram Link"
                  aria-label="Website or Instagram Link"
                  className="h-11 rounded-xl border border-[#E7E5E0] bg-white px-4 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#2563EB] focus:outline-none"
                />
                <input
                  type="text"
                  name="emailOrPhone"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="Your Email or Phone"
                  aria-label="Your Email or Phone"
                  className="h-11 rounded-xl border border-[#E7E5E0] bg-white px-4 text-[14px] text-[#141413] placeholder:text-[#78716C] focus:border-[#2563EB] focus:outline-none"
                />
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
                <div className="md:col-span-3">
                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#141413] px-6 text-[13.5px] font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitStatus === 'submitting' ? 'Submitting...' : 'Send Free Sample Request →'}
                  </button>
                </div>
              </form>
            )}

            {submitStatus === 'error' && (
              <p className="mt-3 text-[13.5px] text-red-600">
                Something went wrong sending your request. Please email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium underline">
                  {CONTACT_EMAIL}
                </a>{' '}
                directly.
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3 text-[13px] text-[#57534E]">
              <span>Prefer to email directly?</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer font-mono-meta text-[12.5px] font-medium text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:decoration-[#2563EB]"
              >
                {copied ? `Copied ${CONTACT_EMAIL}` : CONTACT_EMAIL}
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free Sample Reel Request')}`}
                className="font-mono-meta text-[12px] text-[#2563EB] hover:underline"
              >
                Open Mail App ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E5E0] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <p className="text-[13px] text-[#57534E]">
            © 2026 RyanP Motion · Serving Alexandria, Arlington &amp; Fairfax, VA
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[13px]">
            <a href="#examples" className="text-[#57534E] transition-colors hover:text-[#141413]">
              Examples
            </a>
            <a href="#how-it-works" className="text-[#57534E] transition-colors hover:text-[#141413]">
              How It Works
            </a>
            <a href="#pricing" className="text-[#57534E] transition-colors hover:text-[#141413]">
              Pricing
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono-meta text-[12.5px] text-[#141413] underline decoration-[#D6D3CD] underline-offset-4 hover:decoration-[#2563EB]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
