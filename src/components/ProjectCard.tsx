import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import type { Project } from "../data/data";

type Props = { project: Project; index?: number };

export default function ProjectCard({ project: p, index = 0 }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="group"
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
    >
      <ProjectMedia video={p.video} image={p.image} alt={`${p.title} preview`} ratio="692/363" cut />

      <div className="mt-[22px] text-sm font-medium uppercase tracking-[0.12em] text-teal">
        {p.type} · {p.year}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 className="font-display text-[40px] uppercase leading-[1.05] tracking-[-0.02em]">
          {p.title}
        </h3>
        {p.status === "in-progress" && <StatusBadge />}
      </div>

      <p className="mt-3 max-w-[660px] text-lg leading-[30px] text-muted">{p.description}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={`/project/${p.slug}`}
          className="cut-sm inline-flex h-[55px] items-center gap-2.5 bg-teal px-6 text-base font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-navy"
        >
          Details <FiArrowUpRight />
        </Link>
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="cut-sm inline-flex h-[55px] items-center gap-2.5 px-6 text-base font-medium uppercase tracking-[0.08em] text-teal shadow-[inset_0_0_0_1px_var(--color-teal)] transition-colors hover:bg-teal hover:text-white"
          >
            Live site <FiArrowUpRight />
          </a>
        )}
      </div>
    </motion.article>
  );
}