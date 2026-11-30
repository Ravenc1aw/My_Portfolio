import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";
import { profile, projects } from "../data/data";

export default function AllProjectsPage() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <div className="topo text-navy" />

        {/* Top bar */}
        <header className="relative z-10 border-b border-navy/10 bg-paper/80 backdrop-blur">
          <div className="mx-auto grid h-[84px] max-w-[1420px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 text-[15px] uppercase tracking-[0.12em]">
            <Link to="/#projects" className="flex items-center gap-3 transition-colors hover:text-teal">
              <FiArrowLeft /> Portfolio
            </Link>
            <span className="font-display text-[22px] tracking-tight">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="text-right text-muted max-md:hidden">All projects</span>
          </div>
        </header>

        <main className="relative mx-auto max-w-[1420px] px-6 pb-24 pt-12 lg:pb-[140px] lg:pt-[100px]">
          <SectionHeading
            title="All projects"
            eyebrow="Everything I've built"
            sub={`${projects.length} projects`}
          />

          <div className="grid gap-x-9 gap-y-12 md:grid-cols-2 lg:gap-y-[60px]">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}