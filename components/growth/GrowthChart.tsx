import type { ChartPoint, GrowthChart as Chart } from "@/lib/calculators/bmi/growth-chart";
import { cn } from "@/lib/utils";
import { linear, xTicksOf, yScaleOf, type Tick } from "./chart-scale";

/**
 * ДЭМБ-ын өсөлтийн графикийг SVG-ээр зурна: −3…+3 z муруй, хүүхдийн цэг.
 * Өнгө ДЭМБ-ын графиктай адил: 0 ногоон, ±2 улаан, ±3 хар, ±1 шар.
 */

const W = 360;
const H = 264;
const PAD = { left: 30, right: 24, top: 10, bottom: 34 } as const;

const STYLE: Record<number, string> = {
  0: "text-success [stroke-width:2]",
  1: "text-warning [stroke-width:1]",
  2: "text-destructive [stroke-width:1.5]",
  3: "text-foreground [stroke-width:1.25]",
};

const MINUS = "−";
const zLabel = (z: number): string => (z === 0 ? "0" : z < 0 ? `${MINUS}${-z}` : `+${z}`);

interface Scales {
  readonly x: (v: number) => number;
  readonly y: (v: number) => number;
}

const pathOf = (points: readonly ChartPoint[], { x, y }: Scales): string =>
  points.map(([m, v], i) => `${i === 0 ? "M" : "L"}${x(m).toFixed(1)},${y(v).toFixed(1)}`).join("");

const XAxis = ({ ticks, unit, x }: { readonly ticks: Tick[]; readonly unit: string; readonly x: Scales["x"] }) => (
  <g className="text-muted-foreground fill-current text-[10px]">
    {ticks.map((t) => (
      <g key={t.value}>
        <line x1={x(t.value)} x2={x(t.value)} y1={PAD.top} y2={H - PAD.bottom} className="stroke-border" />
        <text x={x(t.value)} y={H - PAD.bottom + 13} textAnchor="middle" className="num">
          {t.label}
        </text>
      </g>
    ))}
    <text x={(PAD.left + W - PAD.right) / 2} y={H - 4} textAnchor="middle">
      {unit}
    </text>
  </g>
);

const YAxis = ({ ticks, y }: { readonly ticks: Tick[]; readonly y: Scales["y"] }) => (
  <g className="text-muted-foreground fill-current text-[10px]">
    {ticks.map((t) => (
      <g key={t.value}>
        <line x1={PAD.left} x2={W - PAD.right} y1={y(t.value)} y2={y(t.value)} className="stroke-border" />
        <text x={PAD.left - 4} y={y(t.value) + 3} textAnchor="end" className="num">
          {t.label}
        </text>
      </g>
    ))}
  </g>
);

const Curves = ({ chart, scales }: { readonly chart: Chart; readonly scales: Scales }) => (
  <g fill="none">
    {chart.curves.map((c) => {
      const [lastMonth, lastValue] = c.points[c.points.length - 1];
      return (
        <g key={c.z} className={STYLE[Math.abs(c.z)]}>
          <path d={pathOf(c.points, scales)} stroke="currentColor" strokeLinejoin="round" />
          <text x={scales.x(lastMonth) + 3} y={scales.y(lastValue) + 3} className="num fill-current text-[9px] [stroke-width:0]">
            {zLabel(c.z)}
          </text>
        </g>
      );
    })}
  </g>
);

const Marker = ({ point: [m, v], scales }: { readonly point: ChartPoint; readonly scales: Scales }) => (
  <g className="text-primary">
    <line x1={scales.x(m)} x2={scales.x(m)} y1={scales.y(v)} y2={H - PAD.bottom} stroke="currentColor" strokeDasharray="3 3" opacity={0.6} />
    <circle cx={scales.x(m)} cy={scales.y(v)} r={5} className="fill-current stroke-card" strokeWidth={2} />
  </g>
);

export default function GrowthChart({ chart, label, className }: { readonly chart: Chart; readonly label: string; readonly className?: string }) {
  const y = yScaleOf(chart);
  const x = xTicksOf(chart);
  const scales: Scales = {
    x: linear({ min: chart.from, max: chart.to }, PAD.left, W - PAD.right),
    y: linear(y.range, H - PAD.bottom, PAD.top),
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={cn("h-auto w-full", className)}>
      <YAxis ticks={y.ticks} y={scales.y} />
      <XAxis ticks={x.ticks} unit={x.unit} x={scales.x} />
      <Curves chart={chart} scales={scales} />
      <Marker point={chart.point} scales={scales} />
    </svg>
  );
}
