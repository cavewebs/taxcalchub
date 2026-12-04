interface AdPlaceholderProps {
  slot: string;
  className?: string;
}

export default function AdPlaceholder({ slot, className = "" }: AdPlaceholderProps) {
  const isSidebar = slot === "sidebar";

  return (
    <div
      data-ad-slot={slot}
      className={`flex items-center justify-center border border-dashed border-[#d4d4d4] bg-[#f5f4f6] font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b8f96] ${
        isSidebar ? "min-h-[250px]" : "min-h-[88px]"
      } ${className}`}
      style={{ borderRadius: 2 }}
      aria-label="Advertisement space"
    >
      Advertisement
    </div>
  );
}
