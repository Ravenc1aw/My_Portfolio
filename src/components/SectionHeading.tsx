import type { ReactNode } from "react";

type Props = { title: string; eyebrow?: string; sub?: ReactNode; dark?: boolean };

export default function SectionHeading({ title, eyebrow, sub, dark = false }: Props) {
  return (
    <div className="mb-14 flex flex-wrap items-end justify-between gap-5 lg:mb-[70px]">
      <h2 className="font-display text-[clamp(72px,6.5vw,128px)] uppercase leading-[0.9] tracking-[-0.02em]">
        {title}
      </h2>
      {(eyebrow || sub) && (
        <div className="pb-2 text-right text-sm uppercase leading-6 tracking-[0.12em] max-md:text-left">
          {eyebrow && (
            <div className={`font-medium ${dark ? "text-gold" : "text-teal"}`}>{eyebrow}</div>
          )}
          {sub && <div className={dark ? "text-muted-dark" : "text-muted"}>{sub}</div>}
        </div>
      )}
    </div>
  );
}