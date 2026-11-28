type Props = {
  src?: string;
  alt: string;
  ratio?: string; // e.g. "16/10" or "3/4"
  cut?: boolean;
  fit?: "cover" | "contain";
  className?: string;
};

// Adds the site's base path (e.g. /My_Portfolio/) to local image paths
const asset = (p: string) =>
  p.startsWith("http") ? p : import.meta.env.BASE_URL + p.replace(/^\//, "");

export default function ImageSlot({ src, alt, ratio = "16/10", cut = false, className = "" }: Props) {
  return (
    <div
      className={`relative w-full overflow-hidden ${cut ? "cut" : ""} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <img src={asset(src)} alt={alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="grid h-full w-full place-items-center border border-dashed border-navy/25 text-sm text-muted"
          style={{
            background:
              "repeating-linear-gradient(135deg, rgb(18 24 41 / 0.06) 0 8px, transparent 8px 16px)",
          }}
        >
          Image goes here
        </div>
      )}
    </div>
  );
}