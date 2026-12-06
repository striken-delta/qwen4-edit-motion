import React, { useMemo } from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";

const gen = rough.generator();

type PathInfo = { d: string; stroke: string; strokeWidth: number; fill: string };

function usePaths(draw: () => { sets: any[]; options: Options }, key: string): PathInfo[] {
  return useMemo(() => {
    const drawable = draw();
    return gen.toPaths(drawable as any) as unknown as PathInfo[];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

const Svg: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  paths: PathInfo[];
  opacity?: number;
}> = ({ x, y, w, h, paths, opacity = 1 }) => (
  <svg
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      overflow: "visible",
      pointerEvents: "none",
      opacity,
    }}
    width={w}
    height={h}
  >
    {paths.map((p, i) => (
      <path
        key={i}
        d={p.d}
        stroke={p.stroke}
        strokeWidth={p.strokeWidth}
        fill={p.fill === "none" ? "none" : p.fill}
        fillRule="evenodd"
      />
    ))}
  </svg>
);

/** Hand-drawn rectangle. x/y/w/h in parent coordinates. */
export const RoughRect: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  seed: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  roughness?: number;
  radius?: number;
  opacity?: number;
}> = ({ x, y, w, h, seed, stroke = "#2B2B2B", strokeWidth = 2, fill, roughness = 1.6, radius = 0, opacity }) => {
  const paths = usePaths(() =>
    gen.rectangle(3, 3, w, h, {
      seed,
      roughness,
      bowing: 1.4,
      stroke,
      strokeWidth,
      fill,
      fillStyle: "solid",
      ...(radius ? { strokeLineDash: undefined } : {}),
    }),
    [x, y, w, h, seed, stroke, strokeWidth, fill, roughness].join("|")
  );
  return (
    <div style={{ position: "absolute", left: x - 3, top: y - 3, width: w + 6, height: h + 6, opacity, borderRadius: radius, overflow: radius ? "hidden" : "visible" }}>
      <Svg x={0} y={0} w={w + 6} h={h + 6} paths={paths} />
    </div>
  );
};

/** Hand-drawn line between two points (parent coordinates). */
export const RoughLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  seed: number;
  stroke?: string;
  strokeWidth?: number;
  roughness?: number;
  opacity?: number;
}> = ({ x1, y1, x2, y2, seed, stroke = "#2B2B2B", strokeWidth = 2, roughness = 1, opacity }) => {
  const pad = 6;
  const minX = Math.min(x1, x2) - pad;
  const minY = Math.min(y1, y2) - pad;
  const w = Math.abs(x2 - x1) + pad * 2;
  const h = Math.abs(y2 - y1) + pad * 2;
  const paths = usePaths(() =>
    gen.line(x1 - minX, y1 - minY, x2 - minX, y2 - minY, { seed, roughness, bowing: 1.2, stroke, strokeWidth }),
    [x1, y1, x2, y2, seed, stroke, strokeWidth, roughness].join("|")
  );
  return <Svg x={minX} y={minY} w={w} h={h} paths={paths} opacity={opacity} />;
};

/** Hand-drawn ellipse / circle. */
export const RoughEllipse: React.FC<{
  cx: number;
  cy: number;
  w: number;
  h: number;
  seed: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  roughness?: number;
  opacity?: number;
}> = ({ cx, cy, w, h, seed, stroke = "#2B2B2B", strokeWidth = 2, fill, roughness = 1, opacity }) => {
  const pad = 4;
  const paths = usePaths(() =>
    gen.ellipse(pad + w / 2, pad + h / 2, w, h, { seed, roughness, bowing: 1.2, stroke, strokeWidth, fill, fillStyle: "solid" }),
    [cx, cy, w, h, seed, stroke, strokeWidth, fill, roughness].join("|")
  );
  return <Svg x={cx - w / 2 - pad} y={cy - h / 2 - pad} w={w + pad * 2} h={h + pad * 2} paths={paths} opacity={opacity} />;
};

/** Solid hand-drawn arrow (line + head) used for the "pull the slider" gesture. */
export const RoughArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  seed: number;
  stroke?: string;
  strokeWidth?: number;
  progress?: number;
}> = ({ x1, y1, x2, y2, seed, stroke = "#E03E3E", strokeWidth = 7, progress = 1 }) => {
  const ex = x1 + (x2 - x1) * progress;
  const ey = y1 + (y2 - y1) * progress;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 22;
  const a1 = ang + Math.PI - 0.45;
  const a2 = ang + Math.PI + 0.45;
  return (
    <>
      <RoughLine x1={x1} y1={y1} x2={ex} y2={ey} seed={seed} stroke={stroke} strokeWidth={strokeWidth} roughness={0.7} />
      {progress > 0.98 ? (
        <>
          <RoughLine x1={x2} y1={y2} x2={x2 + hl * Math.cos(a1)} y2={y2 + hl * Math.sin(a1)} seed={seed + 1} stroke={stroke} strokeWidth={strokeWidth} roughness={0.6} />
          <RoughLine x1={x2} y1={y2} x2={x2 + hl * Math.cos(a2)} y2={y2 + hl * Math.sin(a2)} seed={seed + 2} stroke={stroke} strokeWidth={strokeWidth} roughness={0.6} />
        </>
      ) : null}
    </>
  );
};
