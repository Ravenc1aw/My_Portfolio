import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/data";

// How many projects the home page shows
const SHOWN = 4;

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 lg:pb-[140px] lg:pt-[140px]">
      <div className="topo text-navy" />
      <div className="relative mx-auto max-w-[1420px] px-6">
        <SectionHeading title="Projects" />

        <div className="grid gap-x-9 gap-y-[60px] md:grid-cols-2">
          {projects.slice(0, SHOWN).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        {/* Centered "View all" button */}
        <div className="mt-14 flex justify-center lg:mt-20">
          <span className="drop-shadow-[0_10px_14px_rgb(17_122_139/0.35)]">
            <Link
              to="/projects"
              className="cut-sm group flex h-[57px] items-center justify-center gap-2.5 bg-teal px-8 text-base font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-navy"
            >
              View all projects
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </span>
        </div>
      </div>
    </section>
  );
}