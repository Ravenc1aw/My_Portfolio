import { FiArrowUpRight } from "react-icons/fi";
import CornerFrame from "./CornerFrame";
import { contact } from "../data/data";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-14 text-white lg:pb-[160px] lg:pt-[180px]">
      <div className="topo text-white" />
      <div className="relative mx-auto grid max-w-[1420px] items-center gap-8 px-6 lg:grid-cols-[1fr_652px] lg:gap-14">
        <div>
          <h2 className="font-display text-[clamp(64px,9vw,170px)] uppercase leading-[1.02] tracking-[-0.02em] lg:leading-[1.06]">
            Let’s
            <br />
            work.
          </h2>
          <p className="mt-4 text-base leading-6 text-muted-dark lg:mt-9 lg:text-[22px] lg:leading-8">
            {contact.availability}
          </p>
        </div>

        <ul className="grid gap-3 lg:gap-[23px]">
          {contact.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group block"
              >
                <CornerFrame className="flex min-h-[54px] items-center !px-4 !py-3 transition-colors group-hover:text-gold lg:h-[70px] lg:!px-[25px] lg:!py-0">
                  <span className="w-[82px] shrink-0 text-[11px] font-medium uppercase tracking-[0.1em] text-gold sm:w-[130px] sm:text-sm lg:w-[168px] lg:tracking-[0.12em]">
                    {l.label}
                  </span>
                  <span className="min-w-0 flex-1 break-words text-[15px] leading-5 lg:truncate lg:text-[22px]">
                    {l.text}
                  </span>
                  <FiArrowUpRight className="ml-2 shrink-0 text-base lg:ml-3 lg:text-xl" aria-hidden="true" />
                </CornerFrame>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}