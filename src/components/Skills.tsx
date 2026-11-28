import CornerFrame from "./CornerFrame";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "../data/data";
import { getIcon } from "../data/icons";

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 lg:pb-[140px] lg:pt-[170px]">
      <div className="topo text-navy" />
      <div className="relative mx-auto max-w-[1420px] px-6">
        <SectionHeading title="Skills" eyebrow="What I work with" sub={`${skillGroups.length} areas`} />

        <div className={`grid gap-6 ${skillGroups.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {skillGroups.map((g) => (
            <CornerFrame key={g.category} className="!px-[27px] !pb-6 !pt-7">
              <div className="text-sm font-medium uppercase tracking-[0.12em] text-teal">{g.category}</div>
              <h3 className="mt-[18px] font-display text-[40px] uppercase leading-none tracking-[-0.02em]">{g.title}</h3>
              <p className="mt-3.5 text-lg leading-[30px] text-muted">{g.description}</p>

              <ul className="mt-[22px] flex flex-wrap gap-3">
                {g.skills.map((name) => {
                  const { icon: Icon, color } = getIcon(name);
                  return (
                    <li
                      key={name}
                      className="flex h-[42px] items-center gap-2.5 border border-navy/15 bg-white/60 px-3.5 text-base transition hover:-translate-y-0.5 hover:border-teal"
                    >
                      <Icon size={20} color={color} aria-hidden="true" />
                      {name}
                    </li>
                  );
                })}
              </ul>
            </CornerFrame>
          ))}
        </div>
      </div>
    </section>
  );
}