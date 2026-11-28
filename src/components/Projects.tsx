import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import ImageSlot from "./ImageSlot";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/data";

// Open real web links in a new tab
const ext = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};

export default function Projects() {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="relative overflow-hidden py-24 lg:pb-[160px] lg:pt-[140px]">
      <div className="topo text-navy" />
      <div className="relative mx-auto max-w-[1420px] px-6">
        <SectionHeading title="Projects" />

        <div className="grid gap-x-9 gap-y-[60px] md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              className="group"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
            >
              <ImageSlot src={p.image} alt={`${p.title} preview`} ratio="692/363" cut />

              <div className="mt-[22px] text-sm font-medium uppercase tracking-[0.12em] text-teal">
                {p.type} · {p.year}
              </div>
              <h3 className="mt-2.5 font-display text-[40px] uppercase leading-[1.05] tracking-[-0.02em]">
                {p.title}
              </h3>
              <p className="mt-3 max-w-[660px] text-lg leading-[30px] text-muted">{p.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={p.detailsUrl}
                  {...ext(p.detailsUrl)}
                  className="cut-sm inline-flex h-[55px] items-center gap-2.5 bg-teal px-6 text-base font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-navy"
                >
                  Details <FiArrowUpRight />
                </a>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    {...ext(p.liveUrl)}
                    className="cut-sm inline-flex h-[55px] items-center gap-2.5 px-6 text-base font-medium uppercase tracking-[0.08em] text-teal shadow-[inset_0_0_0_1px_var(--color-teal)] transition-colors hover:bg-teal hover:text-white"
                  >
                    Live site <FiArrowUpRight />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}