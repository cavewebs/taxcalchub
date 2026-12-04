import type { ReactNode } from "react";

interface CalculatorCardProps {
  children: ReactNode;
}

export default function CalculatorCard({ children }: CalculatorCardProps) {
  return (
    <section
      className="relative border border-[#e5e5e5] bg-card"
      style={{ borderRadius: 4 }}
    >
      <span className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="absolute -left-px -top-px h-2 w-2 rounded-tl-[2px] border border-hairline" />
        <span className="absolute -right-px -top-px h-2 w-2 rounded-tr-[2px] border border-hairline" />
        <span className="absolute -bottom-px -left-px h-2 w-2 rounded-bl-[2px] border border-hairline" />
        <span className="absolute -bottom-px -right-px h-2 w-2 rounded-br-[2px] border border-hairline" />
      </span>
      <div className="p-5 sm:p-7">{children}</div>
    </section>
  );
}
