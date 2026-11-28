import { profile, footer } from "../data/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-muted-dark">
      <div className="mx-auto flex max-w-[1420px] flex-wrap items-center justify-between gap-3 px-6 py-7">
        <span className="font-display text-2xl uppercase tracking-[-0.02em] text-white">
          {profile.firstName} {profile.lastName}
        </span>
        <span className="text-sm uppercase tracking-[0.12em]">
          Built with React and Tailwind in {footer.city}
        </span>
      </div>
    </footer>
  );
}