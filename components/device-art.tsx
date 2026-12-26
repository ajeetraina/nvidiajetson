import { cn } from "@/lib/utils";

/**
 * Original isometric device illustrations, generated from simple box geometry.
 * They are not photographs or NVIDIA artwork, only recognisable silhouettes per family.
 */

type Pt = [number, number, number];
const C = Math.cos(Math.PI / 6);
const project = ([x, y, z]: Pt): [number, number] => [(x - y) * C, (x + y) * 0.5 - z];
const poly = (pts: Pt[]) => pts.map((p) => project(p).map((n) => n.toFixed(1)).join(",")).join(" ");

type Tone = { top: string; left: string; right: string };
const tones = {
  lime: { top: "fill-lime", left: "fill-lime-dark", right: "fill-lime-darker" },
  limeMuted: { top: "fill-[#d5d9d2] dark:fill-[#3a3f3b]", left: "fill-[#c2c7bf] dark:fill-[#2f3430]", right: "fill-[#aeb3ab] dark:fill-[#272b28]" },
  silver: { top: "fill-[#eceef0]", left: "fill-[#d2d5d9]", right: "fill-[#b9bdc2]" },
  graphite: { top: "fill-[#5a6067]", left: "fill-[#3b4045]", right: "fill-[#2c3034]" },
  black: { top: "fill-[#33373b]", left: "fill-[#222528]", right: "fill-[#181a1c]" },
  pcb: { top: "fill-[#2f6a3a]", left: "fill-[#245430]", right: "fill-[#1b4225]" },
} satisfies Record<string, Tone>;

function Box({ o, w, d, h, tone }: { o: Pt; w: number; d: number; h: number; tone: Tone }) {
  const [x, y, z] = o;
  return (
    <g>
      <polygon className={tone.left} points={poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} />
      <polygon className={tone.right} points={poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} />
      <polygon className={tone.top} points={poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
    </g>
  );
}

/** Parallel fin lines drawn on a top face. */
function Fins({ o, w, d, count, className }: { o: Pt; w: number; d: number; count: number; className: string }) {
  const [x, y, z] = o;
  return (
    <g className={className} strokeWidth="1.4" strokeLinecap="round">
      {Array.from({ length: count }).map((_, i) => {
        const yy = y + ((i + 0.5) * d) / count;
        const [a, b] = [project([x, yy, z]), project([x + w, yy, z])];
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
      })}
    </g>
  );
}

/** Port openings on the left (front) face. */
function Ports({ o, w, d, n, z0, className }: { o: Pt; w: number; d: number; n: number; z0: number; className: string }) {
  const [x, y] = o;
  return (
    <g className={className}>
      {Array.from({ length: n }).map((_, i) => {
        const px = x + 10 + i * ((w - 20) / n);
        return <polygon key={i} points={poly([[px, y + d, z0 + 3], [px + 8, y + d, z0 + 3], [px + 8, y + d, z0 + 8], [px, y + d, z0 + 8]])} />;
      })}
    </g>
  );
}

function Device({ family }: { family: Family }) {
  const T = 14; // tile height
  switch (family) {
    case "Thor": {
      const w = 118, d = 86, h = 34;
      return (
        <>
          <Box o={[20, 20, T]} w={w} d={d} h={h} tone={tones.silver} />
          <Box o={[34, 30, T + h]} w={w - 28} d={d - 20} h={2} tone={tones.graphite} />
          <Fins o={[38, 32, T + h + 2]} w={w - 36} d={d - 24} count={11} className="stroke-[#1d2023]" />
          <Ports o={[20, 20, T]} w={w} d={d} n={6} z0={T + 6} className="fill-[#7c8187]" />
        </>
      );
    }
    case "Orin":
      return (
        <>
          <Box o={[20, 20, T]} w={86} d={78} h={30} tone={tones.silver} />
          <Box o={[28, 28, T + 30]} w={70} d={62} h={3} tone={tones.graphite} />
          <Fins o={[30, 30, T + 33]} w={66} d={58} count={9} className="stroke-[#1d2023]" />
          <Ports o={[20, 20, T]} w={86} d={78} n={4} z0={T + 5} className="fill-[#7c8187]" />
        </>
      );
    case "Xavier":
      return (
        <>
          <Box o={[20, 20, T]} w={84} d={76} h={28} tone={tones.graphite} />
          <Fins o={[26, 26, T + 28]} w={72} d={64} count={10} className="stroke-[#23272a]" />
          <Ports o={[20, 20, T]} w={84} d={76} n={4} z0={T + 5} className="fill-[#8a9096]" />
        </>
      );
    case "Nano":
    case "TX": {
      const big = family === "TX";
      const w = big ? 86 : 74, d = big ? 66 : 58;
      return (
        <>
          <Box o={[20, 20, T]} w={w} d={d} h={5} tone={tones.pcb} />
          <Box o={[20 + w * 0.28, 20 + d * 0.2, T + 5]} w={w * 0.46} d={d * 0.55} h={big ? 10 : 16} tone={tones.black} />
          <Fins o={[20 + w * 0.3, 20 + d * 0.22, T + 5 + (big ? 10 : 16)]} w={w * 0.42} d={d * 0.5} count={7} className="stroke-[#111315]" />
          <Ports o={[20, 20, T]} w={w} d={d} n={big ? 5 : 4} z0={T - 1} className="fill-[#c9ccd0]" />
        </>
      );
    }
  }
}

const tileSize: Record<Family, [number, number]> = {
  Thor: [158, 126],
  Orin: [126, 118],
  Xavier: [124, 116],
  Nano: [114, 98],
  TX: [126, 106],
};

type Family = "Thor" | "Orin" | "Xavier" | "Nano" | "TX";

export function DeviceArt({ family, className, legacy = false }: { family: Family; className?: string; legacy?: boolean }) {
  const [tw, td] = tileSize[family];
  // Bounds of the projected tile plus headroom for the device.
  const minX = -td * C - 2, maxX = tw * C + 2;
  const minY = -70, maxY = (tw + td) * 0.5 + 2;
  return (
    <svg
      viewBox={`${minX.toFixed(1)} ${minY} ${(maxX - minX).toFixed(1)} ${maxY - minY}`}
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label={`Illustration of a Jetson ${family} developer kit`}
    >
      <Box o={[0, 0, 0]} w={tw} d={td} h={14} tone={legacy ? tones.limeMuted : tones.lime} />
      <g opacity={legacy ? 0.8 : 1}>
        <Device family={family} />
      </g>
    </svg>
  );
}

/** Hero scene: three generations side by side, smallest to largest. */
export function DeviceScene({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-end justify-center gap-2 sm:gap-4", className)} aria-label="Illustrations of Jetson Orin Nano, AGX Orin and AGX Thor developer kits" role="img">
      <DeviceArt family="Nano" className="w-[26%]" />
      <DeviceArt family="Orin" className="w-[32%]" />
      <DeviceArt family="Thor" className="w-[40%]" />
    </div>
  );
}
