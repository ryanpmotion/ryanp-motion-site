import { useEffect, useRef, useState } from 'react';
import type { VideoItem } from '../data/portfolios';

interface VideoCardProps {
  item: VideoItem;
  isActive: boolean;
  onActivate: (slug: string) => void;
  accent?: 'charcoal' | 'cobalt';
}

export function VideoCard({
  item,
  isActive,
  onActivate,
  accent = 'charcoal',
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (!isActive) {
      el.pause();
      el.muted = true;
      el.loop = true;
      if (el.currentTime !== 0) {
        try {
          el.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
      setIsPreviewPlaying(false);
    }
  }, [isActive]);

  const handleMouseEnter = () => {
    if (isActive) return;
    const el = videoRef.current;
    if (!el) return;
    setIsHovering(true);
    el.muted = true;
    el.loop = true;
    void el.play().catch(() => {
      // Ignore autoplay restrictions if any
    });
  };

  const handleMouseLeave = () => {
    if (isActive) return;
    const el = videoRef.current;
    setIsHovering(false);
    setIsPreviewPlaying(false);
    if (!el) return;
    el.pause();
    try {
      el.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is loaded
    }
  };

  const handleCardClick = () => {
    if (isActive) return;
    const el = videoRef.current;
    onActivate(item.slug);
    if (!el) return;
    el.muted = false;
    el.loop = false;
    try {
      el.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is loaded
    }
    void el.play().catch(() => {
      // Fallback if unmuted play is blocked
    });
  };

  const aspectClass = item.aspect === '16/9' ? 'aspect-video' : 'aspect-[9/16]';
  const showPoster = !isActive && !isPreviewPlaying;

  return (
    <article className="group flex flex-col">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        className={`relative w-full overflow-hidden rounded-2xl border border-[#E7E5E0] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-200 ${
          !isActive ? 'cursor-pointer hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(20,20,19,0.08)]' : ''
        } ${aspectClass}`}
      >
        <video
          ref={videoRef}
          src={item.videoSrc}
          poster={item.posterSrc}
          preload="metadata"
          playsInline
          controls={isActive}
          onPlaying={() => {
            if (!isActive) {
              setIsPreviewPlaying(true);
            }
          }}
          className="h-full w-full bg-[#141413] object-cover"
        />

        {/* Crisp .jpg poster overlay when idle so mouseLeave returns cleanly to poster */}
        <img
          src={item.posterSrc}
          alt={item.title}
          loading="lazy"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            showPoster ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Floating top-right mono spec pill */}
        <div
          className={`pointer-events-none absolute top-3 right-3 z-10 rounded-full border border-white/15 bg-[#141413]/75 px-2.5 py-1 font-mono-meta text-[10.5px] font-medium tracking-[0.04em] text-white backdrop-blur-md transition-opacity duration-200 ${
            isActive ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {item.specBadge}
        </div>

        {/* Subtle play / sound affordance when not actively playing with sound */}
        {!isActive && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#141413]/70 text-white shadow-sm backdrop-blur-md transition-all duration-200 ${
                isHovering
                  ? 'scale-105 bg-[#141413]/85 opacity-95'
                  : 'opacity-90 group-hover:scale-105'
              } ${
                accent === 'cobalt'
                  ? 'group-hover:border-[#DBEAFE]/60'
                  : 'group-hover:border-white/40'
              }`}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
        <h3 className="text-[15px] font-medium tracking-[-0.02em] text-[#141413]">
          {item.title}
        </h3>
        <span className="font-mono-meta shrink-0 text-[11px] tracking-[0.02em] text-[#78716C]">
          {item.conceptTag}
        </span>
      </div>
    </article>
  );
}
