import { FiArrowUpRight } from "react-icons/fi";
import CornerFrame from "./CornerFrame";
import { contact } from "../data/data";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-24 text-white lg:pb-[160px] lg:pt-[180px]">
      <div className="topo text-white" />
      <div className="relative mx-auto grid max-w-[1420px] items-center gap-14 px-6 lg:grid-cols-[1fr_652px]">
        <div>
          <h2 className="font-display text-[clamp(96px,9vw,170px)] uppercase leading-[1.06] tracking-[-0.02em]">
            Let’s
            <br />
            work.
          </h2>
          <p className="mt-9 text-[22px] leading-8 text-muted-dark">{contact.availability}</p>
        </div>

        <ul className="grid gap-[23px]">
          {contact.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group block"
              >
                <CornerFrame className="flex h-[70px] items-center !px-[25px] !py-0 transition-colors group-hover:text-gold">
                  <span className="w-[130px] shrink-0 text-sm font-medium uppercase tracking-[0.12em] text-gold sm:w-[168px]">
                    {l.label}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-lg sm:text-[22px]">{l.text}</span>
                  <FiArrowUpRight className="ml-3 shrink-0 text-xl" aria-hidden="true" />
                </CornerFrame>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}