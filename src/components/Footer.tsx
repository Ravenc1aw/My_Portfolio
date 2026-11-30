import { profile, footer } from "../data/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-muted-dark">
      <div className="mx-auto flex max-w-[1420px] flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 lg:px-6 lg:py-7">
        <span className="font-display text-lg uppercase tracking-[-0.02em] text-white lg:text-2xl">
          {profile.firstName} {profile.lastName}
        </span>
        <span className="text-[10px] uppercase leading-4 tracking-[0.08em] lg:text-sm lg:tracking-[0.12em]">
          Built with React and Tailwind in {footer.city}
        </span>
      </div>
    </footer>
  );
}