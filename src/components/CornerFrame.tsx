import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export default function CornerFrame({ children, className = "" }: Props) {
  return <div className={`corner-frame p-6 ${className}`}>{children}</div>;
}