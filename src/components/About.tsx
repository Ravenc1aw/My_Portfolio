import CornerFrame from "./CornerFrame";
import SectionHeading from "./SectionHeading";
import { profile, aboutCards } from "../data/data";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy py-14 text-white lg:pb-[160px] lg:pt-[170px]">
      <div className="topo text-white" />
      <div className="relative mx-auto max-w-[1420px] px-6">
        <SectionHeading title="About" eyebrow="Who I am" sub={profile.location} dark />

        <div className="grid gap-6 lg:grid-cols-[1fr_623px] lg:gap-14">
          <div className="max-w-[700px]">
            <p className="text-[17px] leading-[1.55] lg:text-[26px] lg:leading-[38.5px]">{profile.bio[0]}</p>
            <p className="mt-3 text-[17px] leading-[1.55] text-muted-dark lg:mt-5 lg:text-[26px] lg:leading-[38.5px]">
              {profile.bio[1]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:gap-[18px]">
            {aboutCards.map((c) => (
              <CornerFrame
                key={c.label}
                className="min-h-[88px] !p-3.5 lg:min-h-[147px] lg:!px-7 lg:!pb-6 lg:!pt-[26px]"
              >
                <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-gold lg:text-sm">
                  {c.label}
                </div>
                <p className="mt-1.5 text-[15px] leading-[21px] lg:mt-3 lg:text-[22px] lg:leading-[34px]">
                  {c.value}
                </p>
              </CornerFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}