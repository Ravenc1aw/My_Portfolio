import type { ReactNode } from "react";

type Props = { title: string; eyebrow?: string; sub?: ReactNode; dark?: boolean };

export default function SectionHeading({ title, eyebrow, sub, dark = false }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 lg:mb-[70px] lg:gap-5">
      <h2 className="font-display text-[clamp(56px,6.5vw,128px)] uppercase leading-[0.9] tracking-[-0.02em]">
        {title}
      </h2>
      {(eyebrow || sub) && (
        <div className="text-right text-xs uppercase leading-5 tracking-[0.12em] max-md:text-left lg:pb-2 lg:text-sm lg:leading-6">
          {eyebrow && (
            <div className={`font-medium ${dark ? "text-gold" : "text-teal"}`}>{eyebrow}</div>
          )}
          {sub && <div className={dark ? "text-muted-dark" : "text-muted"}>{sub}</div>}
        </div>
      )}
    </div>
  );
}