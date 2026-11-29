// Small "In progress" pill with a pulsing dot
export default function StatusBadge({ label = "In progress" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-navy shadow-[inset_0_0_0_1px_rgb(245_197_24/0.7)]">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
      </span>
      {label}
    </span>
  );
}