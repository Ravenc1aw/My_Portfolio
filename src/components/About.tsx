import CornerFrame from "./CornerFrame";
import SectionHeading from "./SectionHeading";
import { profile, aboutCards } from "../data/data";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy py-24 text-white lg:pb-[160px] lg:pt-[170px]">
      <div className="topo text-white" />
      <div className="relative mx-auto max-w-[1420px] px-6">
        <SectionHeading title="About" eyebrow="Who I am" sub={profile.location} dark />

        <div className="grid gap-12 lg:grid-cols-[1fr_623px] lg:gap-14">
          <div className="max-w-[700px]">
            <p className="text-[22px] leading-[1.5] lg:text-[26px] lg:leading-[38.5px]">{profile.bio[0]}</p>
            <p className="mt-5 text-[22px] leading-[1.5] text-muted-dark lg:text-[26px] lg:leading-[38.5px]">
              {profile.bio[1]}
            </p>
          </div>

          <div className="grid gap-[18px] sm:grid-cols-2">
            {aboutCards.map((c) => (
              <CornerFrame key={c.label} className="min-h-[147px] !px-7 !pb-6 !pt-[26px]">
                <div className="text-sm font-medium uppercase tracking-[0.1em] text-gold">{c.label}</div>
                <p className="mt-3 text-[22px] leading-[34px]">{c.value}</p>
              </CornerFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}