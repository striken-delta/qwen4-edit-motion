import React from "react";
import { C, F } from "./theme";
import { RoughRect, RoughLine, RoughEllipse } from "./rough";

export const Txt: React.FC<{
  x: number; y: number; text: string; size?: number; color?: string; font?: string;
  align?: "left" | "center" | "right"; weight?: number; opacity?: number; rotate?: number;
  outline?: string; width?: number; lineHeight?: number;
}> = ({ x, y, text, size = 20, color = C.ink, font = F.hand, align = "left", weight = 400, opacity = 1, rotate = 0, outline, width, lineHeight = 1.2 }) => (
  <div style={{
    position: "absolute", left: x, top: y, width, textAlign: align, fontFamily: font,
    fontSize: size, color, fontWeight: weight, opacity, lineHeight,
    transform: `rotate(${rotate}deg)`, transformOrigin: align === "center" ? "center top" : "left top",
    textShadow: outline ? `2px 0 ${outline}, -2px 0 ${outline}, 0 2px ${outline}, 0 -2px ${outline}, 2px 2px ${outline}, -2px -2px ${outline}` : undefined,
    whiteSpace: "pre-line",
  }}>{text}</div>
);

/* ---------------- Robot mascot ---------------- */
export type Eyes = "sparkle" | "happy" | "squeeze" | "cool" | "dot";
export const Robot: React.FC<{
  x: number; y: number; scale?: number; eyes?: Eyes; arms?: "down" | "up" | "drag" | "pull";
  opacity?: number; rotate?: number;
}> = ({ x, y, scale = 1, eyes = "sparkle", arms = "down", opacity = 1, rotate = 0 }) => {
  const W = 74, H = 62;
  const armUp = arms === "up" || arms === "pull";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H + 22, opacity, transform: `scale(${scale}) rotate(${rotate}deg)`, transformOrigin: "center bottom" }}>
      {/* arms */}
      <div style={{ position: "absolute", left: -10, top: armUp ? 4 : 26, width: 16, height: 9, background: C.red, border: `2px solid ${C.ink}`, borderRadius: 4, transform: `rotate(${armUp ? -30 : 12}deg)` }} />
      <div style={{ position: "absolute", right: -10, top: armUp ? 4 : 26, width: 16, height: 9, background: C.red, border: `2px solid ${C.ink}`, borderRadius: 4, transform: `rotate(${armUp ? 30 : -12}deg)` }} />
      {/* body */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, background: C.red, border: `2.5px solid ${C.ink}`, borderRadius: 10 }} />
      {/* eyes */}
      {eyes === "cool" ? (
        <div style={{ position: "absolute", left: 12, top: 18, width: W - 24, height: 14, background: C.ink, borderRadius: 4 }} />
      ) : eyes === "happy" ? (
        <>
          <div style={{ position: "absolute", left: 18, top: 24, width: 14, height: 8, borderTop: `3px solid ${C.ink}`, borderRadius: "50% 50% 0 0" }} />
          <div style={{ position: "absolute", right: 18, top: 24, width: 14, height: 8, borderTop: `3px solid ${C.ink}`, borderRadius: "50% 50% 0 0" }} />
        </>
      ) : eyes === "squeeze" ? (
        <>
          <Txt x={16} y={16} text=">" size={20} color={C.ink} font={F.bold} />
          <Txt x={44} y={16} text="<" size={20} color={C.ink} font={F.bold} />
        </>
      ) : eyes === "dot" ? (
        <>
          <div style={{ position: "absolute", left: 22, top: 24, width: 7, height: 7, background: C.ink, borderRadius: 4 }} />
          <div style={{ position: "absolute", right: 22, top: 24, width: 7, height: 7, background: C.ink, borderRadius: 4 }} />
        </>
      ) : (
        <>
          <Txt x={16} y={12} text="✦" size={22} color={C.yellow} font={F.bold} />
          <Txt x={42} y={12} text="✦" size={22} color={C.yellow} font={F.bold} />
        </>
      )}
      {/* blush */}
      <div style={{ position: "absolute", left: 8, top: 38, width: 10, height: 6, background: "#F2907F", borderRadius: 4, opacity: 0.8 }} />
      <div style={{ position: "absolute", right: 8, top: 38, width: 10, height: 6, background: "#F2907F", borderRadius: 4, opacity: 0.8 }} />
      {/* legs */}
      <div style={{ position: "absolute", left: 16, top: H - 2, width: 10, height: 20, background: C.red, border: `2px solid ${C.ink}`, borderRadius: 4 }} />
      <div style={{ position: "absolute", right: 16, top: H - 2, width: 10, height: 20, background: C.red, border: `2px solid ${C.ink}`, borderRadius: 4 }} />
    </div>
  );
};

/* ---------------- Speech bubble ---------------- */
export const Bubble: React.FC<{ x: number; y: number; text: string; scale?: number; size?: number }> = ({ x, y, text, scale = 1, size = 26 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, transformOrigin: "center bottom" }}>
    <div style={{ position: "relative", background: C.white, border: `2.5px solid ${C.ink}`, borderRadius: 14, padding: "8px 16px", fontFamily: F.bold, fontSize: size, color: C.ink, whiteSpace: "nowrap" }}>
      {text}
      <div style={{ position: "absolute", left: 24, bottom: -12, width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderTop: `12px solid ${C.ink}` }} />
      <div style={{ position: "absolute", left: 26, bottom: -8, width: 0, height: 0, borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: `10px solid ${C.white}` }} />
    </div>
  </div>
);

/* ---------------- Stamp ---------------- */
export const Stamp: React.FC<{ x: number; y: number; text: string; color?: string; rotate?: number; scale?: number; size?: number }> = ({ x, y, text, color = "#3FA36B", rotate = -12, scale = 1, size = 26 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg) scale(${scale})`, transformOrigin: "center center" }}>
    <div style={{ border: `3px solid ${color}`, borderRadius: 10, padding: "4px 14px", fontFamily: F.bold, fontSize: size, color, background: "rgba(255,255,255,0.7)" }}>{text}</div>
  </div>
);

/* ---------------- Note card ---------------- */
export const NoteCard: React.FC<{
  x: number; y: number; w: number; h: number; reveal: number;
  lines: { text: string; font?: string; size?: number; color?: string }[];
}> = ({ x, y, w, h, reveal, lines }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
    <div style={{ position: "absolute", inset: 0, background: C.white, border: `2.5px solid ${C.ink}`, borderRadius: 6, backgroundImage: "repeating-linear-gradient(transparent, transparent 33px, #E8E4D8 33px, #E8E4D8 34px)", backgroundPosition: "0 40px" }} />
    <div style={{ position: "absolute", left: w / 2 - 45, top: -10, width: 90, height: 22, background: C.yellow, opacity: 0.9, transform: "rotate(-2deg)" }} />
    {lines.map((l, i) => (
      <div key={i} style={{ position: "absolute", left: 24, top: 34 + i * 62, opacity: reveal > i ? 1 : 0, fontFamily: l.font ?? F.hand, fontSize: l.size ?? 34, color: l.color ?? C.ink }}>{l.text}</div>
    ))}
  </div>
);

/* ---------------- Phone preview scenes ---------------- */
const Night: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#1B2A5E,#2E3F7E)" }}>
    <div style={{ position: "absolute", right: 26, top: 22, width: 34, height: 34, borderRadius: "50%", background: C.yellow, boxShadow: `10px 4px 0 0 #1B2A5E inset` }} />
    {[...Array(14)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 37) % 180, top: 18 + ((i * 53) % 90), width: 3, height: 3, background: "#FFF", borderRadius: 2, opacity: 0.8 }} />
    ))}
    {[...Array(7)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: i * 28, bottom: 0, width: 24, height: 60 + ((i * 31) % 70), background: "#141C3F" }}>
        {[...Array(6)].map((_, j) => (
          <div key={j} style={{ position: "absolute", left: 4 + (j % 2) * 10, top: 8 + Math.floor(j / 2) * 16, width: 6, height: 8, background: (i + j) % 3 ? C.yellow : "#3A4A8F", opacity: 0.9 }} />
        ))}
      </div>
    ))}
  </div>
);

const Ramen: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#F7E3B0" }}>
    <div style={{ position: "absolute", left: "50%", top: 96, transform: "translateX(-50%)", width: 130, height: 62, background: "#E8604C", borderRadius: "0 0 70px 70px", border: `3px solid ${C.ink}` }} />
    <div style={{ position: "absolute", left: "50%", top: 88, transform: "translateX(-50%)", width: 130, height: 26, background: "#FFF3D6", borderRadius: "50%", border: `3px solid ${C.ink}` }} />
    {[...Array(5)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 60 + i * 16, top: 92, width: 4, height: 20, background: "#F2C879", borderRadius: 2, transform: `rotate(${i * 6 - 12}deg)` }} />
    ))}
    <div style={{ position: "absolute", left: 96, top: 90, width: 26, height: 18, background: "#FFF", borderRadius: "50%", border: `2px solid ${C.ink}` }}>
      <div style={{ position: "absolute", left: 8, top: 5, width: 10, height: 8, background: C.yellow, borderRadius: "50%" }} />
    </div>
    <div style={{ position: "absolute", left: 120, top: 20, width: 5, height: 80, background: "#B5763A", transform: "rotate(18deg)" }} />
    <div style={{ position: "absolute", left: 132, top: 20, width: 5, height: 80, background: "#B5763A", transform: "rotate(22deg)" }} />
    <Txt x={0} y={30} width={200} align="center" text="拉 面" size={22} color={C.ink} font={F.bold} />
  </div>
);

const Shiba: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: C.mint }}>
    <div style={{ position: "absolute", left: "50%", top: 70, transform: "translateX(-50%)", width: 110, height: 100, background: "#E8944A", borderRadius: "50% 50% 46% 46%", border: `3px solid ${C.ink}` }} />
    <div style={{ position: "absolute", left: 42, top: 52, width: 30, height: 30, background: "#E8944A", border: `3px solid ${C.ink}`, borderRadius: "60% 40% 0 0", transform: "rotate(-18deg)" }} />
    <div style={{ position: "absolute", right: 42, top: 52, width: 30, height: 30, background: "#E8944A", border: `3px solid ${C.ink}`, borderRadius: "40% 60% 0 0", transform: "rotate(18deg)" }} />
    <div style={{ position: "absolute", left: "50%", top: 116, transform: "translateX(-50%)", width: 62, height: 44, background: "#FFF6E8", borderRadius: "50%" }} />
    <div style={{ position: "absolute", left: 66, top: 104, width: 8, height: 10, background: C.ink, borderRadius: 4 }} />
    <div style={{ position: "absolute", right: 66, top: 104, width: 8, height: 10, background: C.ink, borderRadius: 4 }} />
    <div style={{ position: "absolute", left: "50%", top: 126, transform: "translateX(-50%)", width: 12, height: 9, background: C.ink, borderRadius: 4 }} />
    <div style={{ position: "absolute", left: 52, top: 122, width: 14, height: 8, background: "#F2907F", borderRadius: 4, opacity: 0.8 }} />
    <div style={{ position: "absolute", right: 52, top: 122, width: 14, height: 8, background: "#F2907F", borderRadius: 4, opacity: 0.8 }} />
    <Txt x={0} y={186} width={200} align="center" text="前方高能" size={20} color={C.ink} font={F.bold} />
  </div>
);

const Synth: React.FC<{ published?: boolean }> = ({ published }) => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#7A3FD8,#E93A8C 55%,#F2547D)" }}>
    {/* rays */}
    {[...Array(6)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: "50%", top: 60, width: 3, height: 150, background: "rgba(255,255,255,0.25)", transformOrigin: "top center", transform: `translateX(-50%) rotate(${i * 30 - 75}deg)` }} />
    ))}
    {/* disco ball */}
    <div style={{ position: "absolute", left: "50%", top: 26, transform: "translateX(-50%)", width: 40, height: 40, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF, #B9C4E8 60%, #8A93C8)", border: `2px solid rgba(255,255,255,0.6)` }} />
    {/* floor */}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90, background: "linear-gradient(#2E4BD8,#1B2A8F)" }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * 16, height: 2, background: "rgba(255,255,255,0.35)" }} />
      ))}
      {[...Array(7)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: "50%", top: 0, width: 2, height: 90, background: "rgba(255,255,255,0.3)", transformOrigin: "top center", transform: `translateX(-50%) rotate(${i * 16 - 48}deg)` }} />
      ))}
    </div>
    {/* sparkles */}
    {[[30, 60], [150, 50], [40, 130], [160, 120], [90, 40]].map(([sx, sy], i) => (
      <Txt key={i} x={sx} y={sy} text="✦" size={i % 2 ? 14 : 20} color={i % 2 ? C.yellow : "#FFF"} font={F.bold} />
    ))}
    {/* robot arms up */}
    <div style={{ position: "absolute", left: "50%", top: 150, transform: "translateX(-50%)" }}>
      <Robot x={-37} y={0} scale={0.95} eyes={published ? "happy" : "sparkle"} arms="up" />
    </div>
    {published ? (
      <>
        <div style={{ position: "absolute", right: 10, top: 70, width: 30, height: 30, borderRadius: "50%", background: C.red, border: `2px solid #FFF` }} />
        <Txt x={150} y={106} text="♥" size={20} color={C.pink} font={F.bold} />
        <Txt x={146} y={126} text="10.1w" size={12} color="#FFF" font={F.bold} />
        <Txt x={150} y={146} text="💬" size={16} color="#FFF" font={F.bold} />
        <Txt x={148} y={164} text="2333" size={12} color="#FFF" font={F.bold} />
        <Txt x={150} y={184} text="↗" size={18} color="#FFF" font={F.bold} />
        <Txt x={146} y={202} text="分享" size={12} color="#FFF" font={F.bold} />
        <Txt x={12} y={252} text="@小亮 · qwen4-max" size={14} color="#FFF" font={F.bold} />
        <Txt x={12} y={270} text="#AI剪辑 #卡点 #code2video" size={11} color="#FFE9F2" font={F.bold} />
      </>
    ) : null}
  </div>
);

export type Scene = "off" | "night" | "ramen" | "shiba" | "synth" | "published";
export const Phone: React.FC<{ x: number; y: number; w?: number; h?: number; scene: Scene; controls?: boolean }> = ({ x, y, w = 210, h = 380, scene, controls = true }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h + (controls ? 34 : 0) }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#141414", borderRadius: 30, border: `3px solid #000`, boxShadow: "0 4px 0 rgba(0,0,0,0.15)" }}>
      <div style={{ position: "absolute", left: 8, top: 8, right: 8, bottom: 8, borderRadius: 24, overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 200, height: 300, transform: `scale(${(w - 16) / 200},${(h - 16) / 300})`, transformOrigin: "top left" }}>
          {scene === "night" ? <Night /> : scene === "ramen" ? <Ramen /> : scene === "shiba" ? <Shiba /> : scene === "synth" ? <Synth /> : scene === "published" ? <Synth published /> : null}
        </div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 12, transform: "translateX(-50%)", width: 60, height: 12, background: "#000", borderRadius: 8 }} />
    </div>
    {controls ? (
      <div style={{ position: "absolute", left: 0, top: h + 8, width: w, display: "flex", justifyContent: "center", gap: 18, color: C.inkSoft, fontSize: 18 }}>
        <span>⏮</span><span>▶</span><span>⏭</span>
      </div>
    ) : null}
  </div>
);

/* ---------------- Slider ---------------- */
export const Slider: React.FC<{ x: number; y: number; w: number; label: string; value: number; display: string; color?: string; knob?: string; seed: number; labelColor?: string }> = ({ x, y, w, label, value, display, color = C.teal, knob = C.white, seed, labelColor }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <Txt x={0} y={0} text={label} size={19} color={C.ink} />
    <div style={{ position: "absolute", right: 0, top: 0 }}>
      <Txt x={-70} y={0} width={70} align="right" text={display} size={17} color={labelColor ?? C.inkSoft} />
    </div>
    <RoughLine x1={0} y1={36} x2={w} y2={36} seed={seed} stroke="#D8D2C0" strokeWidth={5} roughness={0.6} />
    {value > 0 ? <RoughLine x1={0} y1={36} x2={w * value / 100} y2={36} seed={seed + 1} stroke={color} strokeWidth={5} roughness={0.6} /> : null}
    <RoughEllipse cx={w * value / 100} cy={36} w={20} h={20} seed={seed + 2} stroke={C.ink} strokeWidth={2} fill={knob} />
  </div>
);

/* ---------------- Adjust panel ---------------- */
export const AdjustPanel: React.FC<{ x: number; y: number; w: number; h: number; flash: number; sat: number; zoom: number; speed: number; satRed?: boolean; satDisplay?: string }> = ({ x, y, w, h, flash, sat, zoom, speed, satRed, satDisplay }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
    <RoughRect x={0} y={0} w={w} h={h} seed={11} fill={C.panel} strokeWidth={2.4} />
    <Txt x={18} y={12} text="调整 ✦" size={24} color={C.ink} />
    <RoughLine x1={16} y1={48} x2={w - 16} y2={48} seed={12} stroke="#D8D2C0" strokeWidth={1.6} />
    <Slider x={18} y={62} w={w - 36} label="闪光" value={flash} display={`${Math.round(flash)}%`} seed={20} />
    <Slider x={18} y={122} w={w - 36} label="饱和度" value={sat} display={satDisplay ?? `${Math.round(sat)}%`} color={satRed ? C.redDeep : C.teal} knob={satRed ? C.yellow : C.white} seed={30} labelColor={satRed ? C.redDeep : undefined} />
    <Slider x={18} y={182} w={w - 36} label="缩放冲击" value={zoom} display={`${Math.round(zoom)}%`} seed={40} />
    <Slider x={18} y={242} w={w - 36} label="速度" value={speed} display={`${(0.5 + speed / 100).toFixed(1)}x`} seed={50} />
  </div>
);

/* ---------------- Top bar ---------------- */
export const TopBar: React.FC<{ frame: number; filename: string; exported?: boolean; opacity?: number }> = ({ frame, filename, exported, opacity = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 62, opacity }}>
    <RoughRect x={8} y={6} w={1264} h={50} seed={60} fill={C.panel} strokeWidth={2.2} />
    <Txt x={26} y={18} text={filename} size={19} color={C.inkSoft} />
    <div style={{ position: "absolute", left: 540, top: 14, background: "#2B2B2B", borderRadius: 8, padding: "4px 18px", fontFamily: F.mono, fontSize: 19, color: "#FFF" }}>
      {`00:00:${String(Math.floor(frame / 30)).padStart(2, "0")}:${String(frame % 30).padStart(2, "0")}`}
    </div>
    <Txt x={720} y={20} text="· 已自动保存" size={16} color={C.inkSoft} />
    <div style={{ position: "absolute", left: 1010, top: 15, background: C.yellow, border: `2px solid ${C.ink}`, borderRadius: 8, padding: "2px 12px", fontFamily: F.bold, fontSize: 16 }}>1080P</div>
    <div style={{ position: "absolute", left: 1100, top: 12, width: 150, height: 34, background: exported ? "#D8D2C0" : C.cyan, border: `2px solid ${C.ink}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.bold, fontSize: 18, color: C.ink }}>
      {exported ? "完成 ✓" : "⬆ 导出"}
    </div>
  </div>
);

/* ---------------- Clip bin ---------------- */
const Thumb: React.FC<{ x: number; y: number; w: number; h: number; kind: Scene; label: string; dur: string }> = ({ x, y, w, h, kind, label, dur }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h + 20 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, borderRadius: 6, overflow: "hidden", border: `2px solid ${C.ink}` }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${w / 200},${h / 300})`, transformOrigin: "top left", width: 200, height: 300 }}>
        {kind === "night" ? <Night /> : kind === "ramen" ? <Ramen /> : kind === "shiba" ? <Shiba /> : <Synth />}
      </div>
      <div style={{ position: "absolute", right: 3, bottom: 2, background: "rgba(0,0,0,0.6)", color: "#FFF", fontSize: 10, borderRadius: 3, padding: "0 4px", fontFamily: F.mono }}>{dur}</div>
    </div>
    <Txt x={0} y={h + 3} width={w} align="center" text={label} size={13} color={C.inkSoft} />
  </div>
);

export const ClipBin: React.FC<{ x: number; y: number; w: number; h: number; opacity?: number }> = ({ x, y, w, h, opacity = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity }}>
    <RoughRect x={0} y={0} w={w} h={h} seed={70} fill={C.panel} strokeWidth={2.4} />
    <div style={{ position: "absolute", left: 14, top: 12, background: C.yellow, border: `2px solid ${C.ink}`, borderRadius: 8, padding: "2px 14px", fontFamily: F.bold, fontSize: 16 }}>素材</div>
    <div style={{ position: "absolute", left: 92, top: 12, border: `2px solid ${C.ink}`, borderRadius: 8, padding: "2px 14px", fontFamily: F.bold, fontSize: 16, color: C.inkSoft }}>转场</div>
    <div style={{ position: "absolute", left: 170, top: 12, border: `2px solid ${C.ink}`, borderRadius: 8, padding: "2px 14px", fontFamily: F.bold, fontSize: 16, color: C.inkSoft }}>文字</div>
    <Thumb x={16} y={50} w={100} h={62} kind="night" label="夜景.mp4" dur="2.4s" />
    <Thumb x={128} y={50} w={100} h={62} kind="ramen" label="拉面.mp4" dur="4.6s" />
    <Thumb x={16} y={136} w={100} h={62} kind="shiba" label="柴犬.mov" dur="2.4s" />
    <Thumb x={128} y={136} w={100} h={62} kind="synth" label="小亮蹦.mp4" dur="2.8s" />
    <div style={{ position: "absolute", left: 16, top: 224, width: 100, height: 56, border: `2px dashed #B9B2A0`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#B9B2A0", fontSize: 26 }}>+</div>
    <div style={{ position: "absolute", left: 128, top: 224, width: 100, height: 56, border: `2px dashed #B9B2A0`, borderRadius: 8 }} />
  </div>
);

/* ---------------- Timeline ---------------- */
export const Timeline: React.FC<{ x: number; y: number; w: number; h: number; playhead: number; clips: number; keys: number; opacity?: number }> = ({ x, y, w, h, playhead, clips, keys, opacity = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity }}>
    <RoughRect x={0} y={0} w={w} h={h} seed={80} fill={C.panel} strokeWidth={2.4} />
    {/* ruler */}
    {[...Array(8)].map((_, i) => (
      <div key={i}>
        <Txt x={90 + i * 150} y={8} text={`0:${String(i * 2).padStart(2, "0")}`} size={13} color={C.inkSoft} font={F.mono} />
        <RoughLine x1={90 + i * 150} y1={28} x2={90 + i * 150} y2={36} seed={90 + i} stroke="#B9B2A0" strokeWidth={1.4} />
      </div>
    ))}
    {/* track buttons */}
    <div style={{ position: "absolute", left: 14, top: 52, width: 40, height: 32, background: C.yellow, border: `2px solid ${C.ink}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.bold, fontSize: 16 }}>T</div>
    <div style={{ position: "absolute", left: 14, top: 92, width: 40, height: 32, background: C.mint, border: `2px solid ${C.ink}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶</div>
    <div style={{ position: "absolute", left: 14, top: 132, width: 40, height: 32, background: C.purple, border: `2px solid ${C.ink}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>♪</div>
    {/* clips row */}
    {[...Array(clips)].map((_, i) => {
      const kinds: Scene[] = ["night", "ramen", "shiba", "synth", "shiba", "synth"];
      const k = kinds[i % kinds.length];
      return (
        <div key={i} style={{ position: "absolute", left: 70 + i * 92, top: 52, width: 88, height: 40, borderRadius: 6, overflow: "hidden", border: `2px solid ${C.ink}` }}>
          <div style={{ position: "absolute", inset: 0, transform: "scale(0.44,0.133)", transformOrigin: "top left", width: 200, height: 300 }}>
            {k === "night" ? <Night /> : k === "ramen" ? <Ramen /> : k === "shiba" ? <Shiba /> : <Synth />}
          </div>
        </div>
      );
    })}
    {/* audio waveform */}
    <div style={{ position: "absolute", left: 70, top: 132, width: Math.max(0, clips * 92 - 4), height: 32, background: C.purple, borderRadius: 6, border: `2px solid ${C.ink}`, opacity: clips > 0 ? 1 : 0 }}>
      {[...Array(40)].map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 4 + i * 12, top: 16 - (4 + ((i * 13) % 12)), width: 3, height: 8 + ((i * 13) % 12) * 2, background: "rgba(255,255,255,0.7)", borderRadius: 2 }} />
      ))}
    </div>
    {/* keyframe triangles */}
    {[...Array(keys)].map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 74 + i * 30, top: h - 26, width: 0, height: 0, borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: `12px solid ${C.yellow}` }} />
    ))}
    {/* playhead */}
    <RoughLine x1={70 + playhead * (w - 120)} y1={40} x2={70 + playhead * (w - 120)} y2={h - 12} seed={100} stroke={C.redDeep} strokeWidth={2.4} />
    <div style={{ position: "absolute", left: 70 + playhead * (w - 120) - 8, top: 34, width: 0, height: 0, borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: `14px solid ${C.redDeep}` }} />
  </div>
);

/* ---------------- Export dialog ---------------- */
export const ExportDialog: React.FC<{ progress: number; scale?: number }> = ({ progress, scale = 1 }) => (
  <div style={{ position: "absolute", left: 440, top: 250, width: 400, transform: `scale(${scale})`, transformOrigin: "center center" }}>
    <RoughRect x={0} y={0} w={400} h={150} seed={110} fill={C.panel} strokeWidth={2.6} />
    <Txt x={0} y={20} width={400} align="center" text="渲染中…" size={26} color={C.ink} font={F.bold} />
    <Txt x={0} y={56} width={400} align="center" text={`${progress.toFixed(2)}%`} size={30} color={C.red} font={F.mono} />
    <RoughLine x1={30} y1={110} x2={370} y2={110} seed={111} stroke="#D8D2C0" strokeWidth={8} roughness={0.5} />
    <RoughLine x1={30} y1={110} x2={30 + 340 * progress / 100} y2={110} seed={112} stroke={C.teal} strokeWidth={8} roughness={0.5} />
  </div>
);
