import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import ImageSlot from "../components/ImageSlot";
import ProjectMedia from "../components/ProjectMedia";
import Footer from "../components/Footer";
import StatusBadge from "../components/StatusBadge";
import { profile, projects } from "../data/data";

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/" replace />;

  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  // The last word of the title goes on its own teal line
  const words = p.title.split(" ");
  const head = words.length > 1 ? words.slice(0, -1).join(" ") : p.title;
  const tail = words.length > 1 ? words[words.length - 1] : "";
  const eyebrow = [p.type, p.stack[0], p.year].filter(Boolean).join(" · ");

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
            <span className="truncate text-right text-muted max-md:hidden">Project · {p.title}</span>
          </div>
        </header>

        {/* Intro: on mobile the order is name, video, text. On desktop the video sits on the right. */}
        <main className="relative mx-auto grid max-w-[1420px] gap-8 px-6 pb-24 pt-12 lg:grid-cols-[1fr_646px] lg:grid-rows-[auto_auto] lg:gap-x-32 lg:gap-y-0 lg:pb-[120px] lg:pt-[140px]">
          {/* 1. Small line, badge and name */}
          <div className="lg:col-start-1 lg:row-start-1">
            <div className="flex flex-wrap items-center gap-3.5 text-sm font-medium uppercase tracking-[0.12em] text-teal">
              <span className="h-px w-9 bg-teal" />
              {eyebrow}
              {p.status === "in-progress" && <StatusBadge />}
            </div>

            <h1 className="mt-6 font-display text-[clamp(72px,7vw,134px)] uppercase leading-[1.1] tracking-[-0.02em] lg:mt-7">
              {head}
              {tail && <span className="block text-teal">{tail}</span>}
            </h1>
          </div>

          {/* 2. Video (or image) */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <ProjectMedia
              video={p.video}
              image={p.image}
              alt={`${p.title} preview`}
              ratio="646/339"
              cut
              controls
            />
          </div>

          {/* 3. Overview, tags and button */}
          <div className="lg:col-start-1 lg:row-start-2 lg:pt-9">
            <p className="max-w-[640px] text-[18px] leading-[1.6] lg:text-[26px] lg:leading-[41px]">
              {p.overview}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2 lg:mt-8">
              {p.stack.map((t) => (
                <li
                  key={t}
                  className="border border-navy/20 px-3 py-1.5 text-sm uppercase tracking-[0.08em] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>

            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="cut-sm mt-8 inline-flex h-[55px] items-center gap-2.5 bg-teal px-6 text-base font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-navy lg:mt-10"
              >
                Live site <FiArrowUpRight />
              </a>
            )}
          </div>
        </main>

        {/* Optional extra screenshots */}
        {p.gallery && p.gallery.length > 0 && (
          <section className="relative mx-auto max-w-[1420px] px-6 pb-24">
            <div className="mb-8 text-sm font-medium uppercase tracking-[0.12em] text-teal">Gallery</div>
            <div className="grid gap-6 md:grid-cols-2">
              {p.gallery.map((g, i) => (
                <ImageSlot key={g} src={g} alt={`${p.title} screenshot ${i + 1}`} ratio="16/10" cut />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Next project */}
      <section className="relative overflow-hidden bg-navy py-20 text-white">
        <div className="topo text-white" />
        <div className="relative mx-auto max-w-[1420px] px-6">
          <div className="text-sm font-medium uppercase tracking-[0.12em] text-gold">Next project</div>
          <Link
            to={`/project/${next.slug}`}
            className="mt-4 inline-flex flex-wrap items-center gap-x-4 gap-y-3 font-display text-[clamp(48px,6vw,110px)] uppercase leading-none tracking-[-0.02em] transition-colors hover:text-gold"
          >
            {next.title} <FiArrowUpRight className="text-[0.6em]" />
            {next.status === "in-progress" && (
              <span className="font-sans text-base tracking-normal">
                <StatusBadge />
              </span>
            )}
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}