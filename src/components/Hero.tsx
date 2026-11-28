import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMapPin, FiBookOpen, FiCode, FiRepeat } from "react-icons/fi";
import CornerFrame from "./CornerFrame";
import ImageSlot from "./ImageSlot";
import { profile, currentRole, projects, skillGroups } from "../data/data";

const label = "text-[13px] font-medium uppercase leading-4 tracking-[0.12em] text-teal";
const latest = projects[0];

export default function Hero() {
  const [alt, setAlt] = useState(0);
  const reduce = useReducedMotion();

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
    <section id="home" className="relative min-h-screen overflow-hidden lg:h-screen lg:min-h-[720px]">
      <div className="topo text-navy" />

      <div className="relative flex flex-col gap-10 px-6 pt-32 lg:h-full lg:flex-row lg:items-center lg:justify-between lg:px-0 lg:pb-0 lg:pl-[5.2vw] lg:pr-[4.7vw] lg:pt-0">
        {/* Name + facts (nudged 30px below centre, as in the reference) */}
        <div className="relative z-10 lg:mt-[60px]">
          <h1 className="font-display text-[clamp(72px,6.6vw,128px)] uppercase leading-[1.06] tracking-[-0.02em]">
            <motion.span className="block" {...line(0)}>{profile.firstName}</motion.span>
            <motion.span className="block" {...line(1)}>{profile.lastName}</motion.span>
          </h1>
          <ul className="mt-11 grid gap-3 text-base uppercase leading-6 tracking-[0.06em]">
            {facts.map((f) => (
              <li key={f.text} className="flex items-center gap-3.5">
                <span className="text-base text-teal">{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>

        {/* Portrait: anchored to the bottom edge, 84% of screen height */}
        <div className="relative mx-auto aspect-[2/3] w-full max-w-[360px] lg:absolute lg:bottom-0 lg:left-[calc(50%+2.3vw)] lg:mx-0 lg:h-[84%] lg:w-auto lg:max-w-none lg:-translate-x-1/2">
          <AnimatePresence mode="wait">
            <motion.div
              key={alt}
              className="absolute inset-0 drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ImageSlot src={profile.portraits[alt].src} alt={profile.portraits[alt].alt} ratio="2/3" className="h-full" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Info panel: 295px wide, 16px gaps, 20px inner padding */}
        <aside className="relative z-10 grid gap-4 lg:w-[295px]">
          <CornerFrame className="!p-5">
            <div className={label}>Currently</div>
            <p className="mt-4 text-[17px] uppercase leading-[22px] tracking-[0.02em]">{currentRole.title}</p>
            <p className="mt-1 text-[15px] uppercase leading-[21px] tracking-[0.04em] text-muted">{currentRole.place}</p>
          </CornerFrame>

          <CornerFrame className="!p-5">
            <div className={label}>Latest project</div>
            <p className="mt-4 text-[17px] uppercase leading-[22px] tracking-[0.02em]">{latest.title}</p>
            <p className="mt-1 text-[15px] uppercase leading-[21px] tracking-[0.04em] text-muted">{latest.year}</p>
            <svg viewBox="0 0 255 40" className="mt-2 h-10 w-full" aria-hidden="true">
              <path d="M0 37C25 28 45 10 70 10C90 10 100 17 125 19C160 22 200 26 255 39" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </CornerFrame>

          <CornerFrame className="!p-5">
            <div className={label}>At a glance</div>
            <div className="mt-4 flex gap-5">
              <Stat label="Skills" value={skillGroups.reduce((n, g) => n + g.skills.length, 0)} />
            </div>
          </CornerFrame>
        </aside>
      </div>

      {/* Bottom actions: 43px above the bottom edge on desktop */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 pb-16 lg:absolute lg:inset-x-0 lg:bottom-[43px] lg:pb-0 lg:pl-[5.2vw] lg:pr-[4.7vw]">
        <button
          onClick={() => setAlt((a) => (a + 1) % profile.portraits.length)}
          className="group flex items-center gap-[15px] text-left"
        >
          <span className="grid h-[50px] w-[50px] place-items-center rounded-full border border-navy transition-colors group-hover:bg-navy group-hover:text-white">
            <FiRepeat />
          </span>
          <span>
            <span className="block text-[15px] font-medium uppercase leading-5 tracking-[0.05em]">
              {alt === 0 ? "Show alternate" : "Show original"}
            </span>
            <span className="block text-sm leading-5 text-muted">Switch portrait</span>
          </span>
        </button>

        <a
          href="#projects"
          className="cut-sm inline-flex h-[57px] items-center gap-2.5 px-7 text-base font-medium uppercase tracking-[0.08em] text-teal shadow-[inset_0_0_0_1px_var(--color-teal)] transition-colors hover:bg-teal hover:text-white"
        >
          View projects <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}

function Stat({ label: text, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="text-[13px] uppercase leading-4 tracking-[0.08em] text-muted">{text}</div>
      <div className="mt-1 font-display text-[40px] leading-none">{value}</div>
    </div>
  );
}