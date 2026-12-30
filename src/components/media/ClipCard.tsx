import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EventClip {
  src: string;
  poster: string;
  title: string;
  /** Tailwind object-position, when the default centre crop cuts something off. */
  focus?: string;
}

/** Gold play button shared by the YouTube cards and the event clips. */
export const PlayBadge = () => (
  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4A208] text-[#0B0B0B] shadow-lifted transition-transform duration-300 ease-out-expo group-hover:scale-105 group-active:scale-95">
    <Play className="ml-1 h-7 w-7" fill="currentColor" strokeWidth={0} aria-hidden="true" />
  </span>
);

/** Self-hosted portrait clip: poster with play button, then the native player. */
export const ClipCard = ({ clip, className, captionClassName }: { clip: EventClip; className?: string; captionClassName?: string }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("m-0", className)}>
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#1F1C19]/10 bg-[#0B0B0B]">
        {playing ? (
          <video
            controls
            autoPlay
            playsInline
            poster={clip.poster}
            aria-label={clip.title}
            className={cn("absolute inset-0 h-full w-full object-cover", clip.focus)}
          >
            <source src={clip.src} type="video/mp4" />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4A208]"
            aria-label={`Play video: ${clip.title}`}
          >
            <img
              src={clip.poster}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className={cn(
                "absolute inset-0 h-full w-full object-cover brightness-[0.85] transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]",
                clip.focus,
              )}
            />
            <PlayBadge />
          </button>
        )}
      </div>
      <figcaption className={cn("mt-3 text-sm font-medium text-[#1F1C19]", captionClassName)}>{clip.title}</figcaption>
    </figure>
  );
};
