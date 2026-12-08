import { useRef, useState } from 'react';
import type { VideoItem } from '../data/portfolios';

interface VideoCardProps {
  item: VideoItem;
  registerRef: (slug: string, el: HTMLVideoElement | null) => void;
  onPlayVideo: (slug: string) => void;
}

export function VideoCard({ item, registerRef, onPlayVideo }: VideoCardProps) {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const setVideoRef = (el: HTMLVideoElement | null) => {
    localRef.current = el;
    registerRef(item.slug, el);
  };

  const handlePlayClick = () => {
    const el = localRef.current;
    if (!el) return;
    el.muted = false;
    setHasStarted(true);
    void el.play();
  };

  const aspectClass =
    item.aspect === '16/9' ? 'aspect-video' : 'aspect-[9/16]';

  return (
    <article className="group flex flex-col">
      <div
        className={`relative w-full overflow-hidden rounded-[6px] border border-[var(--line)] bg-[#06080d] transition-colors duration-200 group-hover:border-[var(--line-hover)] ${aspectClass}`}
      >
        <video
          ref={setVideoRef}
          src={item.videoSrc}
          poster={item.posterSrc}
          preload="metadata"
          playsInline
          controls={hasStarted}
          onPlay={() => {
            setHasStarted(true);
            setIsPlaying(true);
            onPlayVideo(item.slug);
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="h-full w-full object-cover bg-black"
        />

        {!isPlaying && (
          <div
            className={`absolute inset-0 flex items-center justify-center ${
              hasStarted ? 'pointer-events-none' : 'cursor-pointer bg-black/15 transition-colors duration-200 hover:bg-black/5'
            }`}
            onClick={!hasStarted ? handlePlayClick : undefined}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePlayClick();
              }}
              aria-label={`Play ${item.title} with sound`}
              className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(232,238,248,0.28)] bg-[rgba(10,14,22,0.72)] text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[var(--line-hover)] hover:bg-[rgba(18,24,38,0.88)] focus-visible:outline-1 focus-visible:outline-[var(--blue-soft)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5 h-4 w-4"
                aria-hidden="true"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div
        className={
          item.aspect === '16/9'
            ? 'mt-3 flex items-baseline justify-between gap-3'
            : 'mt-3 flex flex-col gap-0.5'
        }
      >
        <h3 className="text-[14px] sm:text-[15px] font-medium tracking-[-0.015em] text-[var(--ink)]">
          {item.title}
        </h3>
        <p className="font-mono-meta shrink-0 text-[10.5px] sm:text-[11px] tracking-[0.03em] text-[var(--ink-3)]">
          {item.formatLabel} &middot; {item.conceptTag}
        </p>
      </div>
    </article>
  );
}
