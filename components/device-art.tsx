import { cn } from "@/lib/utils";

/**
 * Original, schematic device illustrations (not photographs, not NVIDIA artwork).
 * Variants differ in board proportion and heatsink fins so families are recognisable at a glance.
 */
const variants = {
  Thor: { w: 200, h: 120, fins: 14, label: "AGX THOR" },
  Orin: { w: 180, h: 110, fins: 11, label: "ORIN" },
  Xavier: { w: 170, h: 105, fins: 10, label: "XAVIER" },
  Nano: { w: 140, h: 95, fins: 8, label: "NANO" },
  TX: { w: 150, h: 92, fins: 7, label: "TX" },
} as const;

export function DeviceArt({ family, className, legacy = false }: { family: keyof typeof variants; className?: string; legacy?: boolean }) {
  const v = variants[family];
  const x = (240 - v.w) / 2, y = (150 - v.h) / 2;
  const finGap = (v.w - 40) / v.fins;
  return (
    <svg viewBox="0 0 240 150" className={cn("h-auto w-full", className)} role="img" aria-label={`Schematic illustration of a Jetson ${family} developer kit`}>
      <defs>
        <pattern id={`grid-${family}`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" className="stroke-border" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="240" height="150" fill={`url(#grid-${family})`} />
      <rect x={x + 6} y={y + 8} width={v.w} height={v.h} rx="10" className="fill-black/5 dark:fill-black/40" />
      <rect x={x} y={y} width={v.w} height={v.h} rx="10" className={legacy ? "fill-muted stroke-border-strong" : "fill-surface stroke-border-strong"} strokeWidth="1.2" />
      <rect x={x + 20} y={y + 14} width={v.w - 40} height={v.h - 40} rx="6" className={legacy ? "fill-border" : "fill-[#1f2523] dark:fill-[#2a3330]"} />
      {Array.from({ length: v.fins }).map((_, i) => (
        <rect key={i} x={x + 24 + i * finGap} y={y + 18} width={finGap * 0.45} height={v.h - 48} rx="1" className={legacy ? "fill-border-strong" : "fill-[#38423e]"} />
      ))}
      <rect x={x + v.w / 2 - 16} y={y + v.h / 2 - 22} width="32" height="20" rx="3" className={legacy ? "fill-fg-subtle" : "fill-accent"} opacity={legacy ? 0.5 : 0.9} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 14 + i * 16} y={y + v.h - 18} width="11" height="7" rx="1.5" className="fill-border-strong" />
      ))}
      <circle cx={x + v.w - 18} cy={y + v.h - 14} r="3" className={legacy ? "fill-fg-subtle" : "fill-accent"} />
      <text x={x + v.w - 28} y={y + v.h - 11} textAnchor="end" className="fill-fg-subtle font-mono" fontSize="8" letterSpacing="1">
        {v.label}
      </text>
    </svg>
  );
}
