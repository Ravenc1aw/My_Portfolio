import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import ImageSlot from "./ImageSlot";

// Adds the site's base path (for example /My_Portfolio/) to local file paths
const asset = (p: string) =>
  p.startsWith("http") ? p : import.meta.env.BASE_URL + p.replace(/^\//, "");

// Share of the video that must be on screen before it plays (0.4 = 40%)
const VISIBLE = 0.4;

type Props = {
  video?: string;
  image?: string; // shown before the video loads, and used if there is no video
  alt: string;
  ratio?: string;
  cut?: boolean;
  controls?: boolean; // show the browser's play/pause, sound and fullscreen controls
};

export default function ProjectMedia({
  video,
  image,
  alt,
  ratio = "692/363",
  cut = false,
  controls = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  // In view: play from the start. Out of view: pause and rewind.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= VISIBLE) {
          el.currentTime = 0;
          el.play().catch(() => {});
        } else {
          el.pause();
          el.currentTime = 0;
        }
      },
      { threshold: [VISIBLE] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduce, video, failed]);

  // No video, or it could not load: show the image
  if (!video || failed) {
    return <ImageSlot src={image} alt={alt} ratio={ratio} cut={cut} />;
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-navy ${cut ? "cut" : ""}`}
      style={{ aspectRatio: ratio }}
    >
      <video
        ref={ref}
        src={asset(video)}
        poster={image ? asset(image) : undefined}
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload={controls ? "metadata" : "none"}
        controls={controls}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />

      {/* For people who prefer reduced motion: no autoplay, so offer a play button */}
      {reduce && !controls && !playing && (
        <button
          onClick={() => ref.current?.play()}
          aria-label={`Play ${alt}`}
          className="absolute inset-0 grid place-items-center bg-navy/30 text-white transition-colors hover:bg-navy/50"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-teal text-2xl">
            <FiPlay />
          </span>
        </button>
      )}
    </div>
  );
}