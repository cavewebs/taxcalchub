import type { ReactNode } from "react";

interface PlateProps {
  children: ReactNode;
  label?: string;
  meta?: string;
  className?: string;
}

/**
 * A plate is the site's one card shape: white fill, 1px stroke, 4px radius,
 * registration ticks at the corners. It replaces the generic rounded +
 * shadow card so interior pages read like the rest of the system.
 */
export default function Plate({ children, label, meta, className = "" }: PlateProps) {
  return (
    <section
      className={`relative border border-[#e5e5e5] bg-card ${className}`}
      style={{ borderRadius: 4 }}
    >
      <span className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="absolute -left-px -top-px h-2 w-2 rounded-tl-[2px] border border-hairline" />
        <span className="absolute -right-px -top-px h-2 w-2 rounded-tr-[2px] border border-hairline" />
        <span className="absolute -bottom-px -left-px h-2 w-2 rounded-bl-[2px] border border-hairline" />
        <span className="absolute -bottom-px -right-px h-2 w-2 rounded-br-[2px] border border-hairline" />
      </span>

      {label && (
        <header className="flex items-baseline justify-between gap-3 border-b border-hairline px-5 py-3 sm:px-6">
          <h2 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
            <span className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#5a5ec0]" aria-hidden="true" />
            {label}
          </h2>
          {meta && (
            <span className="font-mono text-[10px] text-muted-foreground tnum">{meta}</span>
          )}
        </header>
      )}

      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}
