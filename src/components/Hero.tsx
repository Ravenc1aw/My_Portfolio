import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMapPin, FiBookOpen, FiCode } from "react-icons/fi";
import CornerFrame from "./CornerFrame";
import ImageSlot from "./ImageSlot";
import { profile, currentRole, projects, skillGroups } from "../data/data";
import { Link } from "react-router-dom";

// Small on mobile, full size from the lg breakpoint up
const label =
  "text-[10px] font-medium uppercase leading-4 tracking-[0.12em] text-teal lg:text-[13px]";
const title =
  "mt-1 text-[13px] uppercase leading-[17px] tracking-[0.02em] lg:mt-4 lg:text-[17px] lg:leading-[22px]";
const sub =
  "mt-0.5 text-[11px] uppercase leading-[15px] tracking-[0.04em] text-muted lg:mt-1 lg:text-[15px] lg:leading-[21px]";

// Solid call-to-action button (the shadow sits on the wrapper because clip-path would cut it off)
function Cta({ className = "" }: { className?: string }) {
  return (
    <span className={`drop-shadow-[0_10px_14px_rgb(17_122_139/0.35)] ${className}`}>
      <Link
        to="/projects"
        className="cut-sm group flex h-[57px] items-center justify-center gap-2.5 bg-teal px-8 text-base font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-navy"
      >
        View projects
        <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const latest = projects[0];
  const portrait = profile.portraits[0];

  const facts = [
    { icon: <FiMapPin />, text: profile.location },
    { icon: <FiBookOpen />, text: profile.education },
    { icon: <FiCode />, text: profile.focus },
  ];

  const line = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.1 + i * 0.15, ease: "easeOut" as const },
  });

  return (
    <section id="home" className="relative overflow-hidden lg:h-screen lg:min-h-[720px]">
      <div className="topo text-navy" />

      <div className="relative flex flex-col gap-8 px-6 pb-8 pt-28 lg:h-full lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-0 lg:pb-0 lg:pl-[5.2vw] lg:pr-[4.7vw] lg:pt-0">
        {/* Name, facts and (on mobile) the CTA */}
        <div className="relative z-10 lg:mt-[60px]">
          <h1 className="font-display text-[clamp(72px,6.6vw,128px)] uppercase leading-[1.06] tracking-[-0.02em]">
            <motion.span className="block" {...line(0)}>{profile.firstName}</motion.span>
            <motion.span className="block" {...line(1)}>{profile.lastName}</motion.span>
          </h1>

          <ul className="mt-6 grid gap-2.5 text-[13px] uppercase leading-5 tracking-[0.06em] lg:mt-11 lg:gap-3 lg:text-base lg:leading-6">
            {facts.map((f) => (
              <li key={f.text} className="flex items-center gap-3 lg:gap-3.5">
                <span className="text-base text-teal">{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>

          <Cta className="mt-7 block lg:hidden" />
        </div>

        {/* Portrait: on mobile its bottom edge fades out; on desktop it is anchored to the bottom */}
        <div className="relative mx-auto aspect-[2/3] w-full max-w-[360px] max-lg:[-webkit-mask-image:linear-gradient(to_bottom,#000_78%,transparent)] max-lg:[mask-image:linear-gradient(to_bottom,#000_78%,transparent)] lg:absolute lg:bottom-0 lg:left-[calc(50%+2.3vw)] lg:mx-0 lg:h-[84%] lg:w-auto lg:max-w-none lg:-translate-x-1/2">
          <div className="absolute inset-0 lg:drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]">
            <ImageSlot src={portrait.src} alt={portrait.alt} ratio="2/3" fit="contain" className="h-full" />
          </div>
        </div>

        {/* Info: one framed panel on mobile, three stacked boxes on desktop */}
        <aside className="corner-frame relative z-10 -mt-12 grid grid-cols-2 items-start gap-x-4 gap-y-3 !p-4 lg:mt-0 lg:w-[295px] lg:grid-cols-1 lg:gap-4 lg:!bg-none lg:!p-0">
          <CornerFrame className="max-lg:!bg-none max-lg:!p-0 lg:!p-5">
            <div className={label}>Currently</div>
            <p className={title}>{currentRole.title}</p>
            <p className={sub}>{currentRole.place}</p>
          </CornerFrame>

          <CornerFrame className="max-lg:border-l max-lg:border-navy/15 max-lg:!bg-none max-lg:!p-0 max-lg:!pl-4 lg:!p-5">
            <div className={label}>Latest project</div>
            <p className={title}>{latest.title}</p>
            <p className={sub}>{latest.year}</p>
            <svg viewBox="0 0 255 40" className="mt-2 hidden h-10 w-full lg:block" aria-hidden="true">
              <path
                d="M0 37C25 28 45 10 70 10C90 10 100 17 125 19C160 22 200 26 255 39"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </CornerFrame>

          <CornerFrame className="max-lg:col-span-2 max-lg:border-t max-lg:border-navy/15 max-lg:!bg-none max-lg:!p-0 max-lg:!pt-3 lg:!p-5">
            <div className="flex items-center justify-between gap-4 lg:block">
              <div className={label}>At a glance</div>
              <div className="flex gap-5 lg:mt-4 lg:gap-5">
                <Stat label="Projects" value={projects.length} />
                <Stat label="Skills" value={skillGroups.length} />
              </div>
            </div>
          </CornerFrame>
        </aside>
      </div>

      {/* Desktop CTA: bottom-right, 43px above the bottom edge */}
      <Cta className="absolute bottom-[43px] right-[4.7vw] z-10 hidden lg:block" />
    </section>
  );
}

function Stat({ label: text, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline gap-1.5 lg:block">
      <div className="text-[11px] uppercase leading-4 tracking-[0.08em] text-muted lg:text-[13px]">{text}</div>
      <div className="font-display text-[22px] leading-none lg:mt-1 lg:text-[40px]">{value}</div>
    </div>
  );
}