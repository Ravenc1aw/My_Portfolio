import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/data";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Scroll-spy: highlight the link whose section is in the middle of the screen
  useEffect(() => {
    const ids = ["home", ...links.map((l) => l.id), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed left-1/2 top-[22px] z-50 w-[calc(100%-24px)] max-w-fit -translate-x-1/2">
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-2 rounded-full bg-white/80 py-2 pl-[26px] pr-2 shadow-[0_6px_30px_rgba(18,24,41,0.12)] backdrop-blur-xl"
      >
        <a href="#home" className="mr-[17px] whitespace-nowrap font-display text-[21px] uppercase tracking-tight">
          {profile.firstName} {profile.lastName}
        </a>

        <ul className="hidden items-center md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative flex h-12 items-center rounded-full px-[19px] text-[17px] font-medium transition-colors ${
                  active === l.id ? "text-white" : "text-navy"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-teal to-[#5fc4d2]"
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="ml-3.5 hidden h-12 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-[17px] text-[17px] font-semibold text-white md:inline-flex"
        >
          Contact <FiArrowUpRight />
        </a>

        <button
          className="rounded-full p-2.5 text-2xl md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {open && (
        <ul className="mt-2 grid gap-1 rounded-3xl bg-white/95 p-3 shadow-lg backdrop-blur-xl md:hidden">
          {[...links, { id: "contact", label: "Contact" }].map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 font-medium hover:bg-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}