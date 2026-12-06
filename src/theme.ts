export const C = {
  paper: "#F6F2E7",
  panel: "#FFFCF4",
  ink: "#2B2B2B",
  inkSoft: "#6B6B6B",
  yellow: "#F7C948",
  teal: "#57C7B4",
  purple: "#C9B8E8",
  red: "#E8604C",
  redDeep: "#E03E3E",
  pink: "#F2547D",
  magenta: "#E93A8C",
  cyan: "#35E0E0",
  blue: "#2E4BD8",
  mint: "#BFE8D8",
  white: "#FFFFFF",
};

export const F = {
  hand: "'LongCang', cursive",
  bold: "'ZCOOL KuaiLe', sans-serif",
  script: "'Caveat', cursive",
  mono: "ui-monospace, 'Cascadia Mono', Consolas, monospace",
};

export const FPS = 30;

/** clamp helper for interpolate */
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** format frames as 00:00:SS:FF timecode */
export function timecode(frame: number): string {
  const totalSec = Math.floor(frame / FPS);
  const ff = frame % FPS;
  const mm = Math.floor(totalSec / 60);
  const ss = totalSec % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return `00:${p(mm)}:${p(ss)}:${p(ff)}`;
}
