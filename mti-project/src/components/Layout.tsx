import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="text-[11px] tracking-[0.25em] uppercase font-semibold text-gold">
        {children}
      </span>
    </div>
  );
}

interface SectionShellProps {
  id: string;
  bg?: string;
  dark?: boolean;
  center?: boolean;
  justifyStart?: boolean;
  children: ReactNode;
}

export function SectionShell({
  id,
  bg = "bg-cream",
  dark = false,
  center = false,
  justifyStart = false,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={[
        "slide fade-up min-h-screen w-full relative overflow-hidden flex flex-col px-6 md:px-20 py-20",
        bg,
        dark ? "text-cream" : "text-navy",
        justifyStart ? "justify-start" : "justify-center",
        center ? "items-center text-center" : "",
      ].join(" ")}
    >
      {children}
    </section>
  );
}
