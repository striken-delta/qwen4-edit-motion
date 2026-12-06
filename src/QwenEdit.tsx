import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { C, F, clamp } from "./theme";
import { FontGate } from "./Fonts";
import { RoughArrow, RoughRect } from "./rough";
import {
  Txt, Robot, Bubble, Stamp, NoteCard, Phone, AdjustPanel, TopBar, ClipBin, Timeline, ExportDialog, Scene,
} from "./parts";

const iv = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], clamp);

export const QwenEdit: React.FC = () => {
  const f = useCurrentFrame();
  const pop = (start: number) =>
    spring({ frame: f - start, fps: 30, config: { damping: 11, stiffness: 130, mass: 0.7 } });

  /* ---- global phase values ---- */
  const editorIn = iv(f, 28, 44, 0, 1);
  const editorGhost = f < 760 ? 1 : iv(f, 760, 792, 1, 0.16);
  const editorOp = editorIn * editorGhost;

  const introOp = f < 24 ? 1 : iv(f, 24, 32, 1, 0);

  /* ---- phone scene ---- */
  let scene: Scene = "off";
  if (f >= 60 && f < 150) scene = "night";
  else if (f >= 150 && f < 260) scene = "ramen";
  else if (f >= 260 && f < 380) scene = "shiba";
  else if (f >= 380 && f < 760) scene = "synth";

  /* ---- sliders ---- */
  const flash = f < 380 ? 0 : iv(f, 380, 420, 0, 70);
  const sat = f < 400 ? 35 : iv(f, 400, 470, 35, 100);
  const satRed = sat >= 99;
  const speed = 50;

  /* ---- timeline ---- */
  const clips = f < 70 ? 0 : f < 160 ? 1 : f < 270 ? 2 : f < 390 ? 3 : f < 520 ? 4 : f < 580 ? 5 : 6;
  const keys = f < 520 ? 0 : Math.round(iv(f, 520, 600, 0, 24));
  // playhead stays at the right edge of already-placed clips; eases forward one clip-width each time a clip lands
  const ADDS = [70, 160, 270, 390, 520, 580];
  const tOf = (n: number) => (n <= 0 ? 0 : (92 * n - 4) / 1128);
  let placed = 0;
  for (const a of ADDS) if (f >= a) placed++;
  let playhead = tOf(placed);
  if (placed > 0) {
    const start = ADDS[placed - 1];
    if (f < start + 12) playhead = iv(f, start, start + 12, tOf(placed - 1), tOf(placed));
  }
  if (f >= 640) playhead = iv(f, 640, 760, tOf(6), 1);

  /* ---- robot path (editor beats) ---- */
  const robotX =
    f < 44 ? -120 :
    f < 70 ? iv(f, 44, 70, -120, 150) :
    f < 150 ? iv(f, 70, 150, 150, 210) :
    f < 260 ? iv(f, 150, 260, 210, 300) :
    f < 380 ? iv(f, 260, 380, 300, 250) :
    f < 520 ? iv(f, 380, 520, 250, 200) :
    f < 640 ? 200 + Math.sin(f / 4) * 6 :
    iv(f, 640, 760, 200, 320);
  const robotY = 430 + (f >= 520 && f < 640 ? Math.abs(Math.sin(f / 5)) * -14 : 0);
  const robotEyes = f >= 380 && f < 520 ? "squeeze" : f >= 520 && f < 640 ? "happy" : "sparkle";
  const robotArms = f >= 400 && f < 470 ? "pull" : f >= 520 && f < 640 ? "up" : "drag";

  /* ---- export ---- */
  const exportIn = f >= 640 && f < 760 ? pop(640) : 0;
  const exportOut = f >= 740 ? iv(f, 740, 758, 1, 0) : 1;
  const exportProgress = iv(f, 660, 740, 0, 99.99);
  const exported = f >= 745;

  /* ---- finale ---- */
  const finOp = f < 760 ? 0 : iv(f, 760, 792, 0, 1);
  const noteReveal = f < 780 ? 0 : f < 810 ? 1 : f < 840 ? 2 : 3;
  const coolIn = f < 800 ? 0 : pop(800);
  const nailIn = f < 860 ? 0 : pop(860);

  return (
    <FontGate>
      <AbsoluteFill style={{ background: C.paper }}>
        {/* ============ EDITOR GROUP ============ */}
        <div style={{ position: "absolute", inset: 0, opacity: editorOp, transform: `scale(${0.94 + 0.06 * editorIn})`, transformOrigin: "center center" }}>
          <TopBar frame={f} filename={exported ? "小亮剪辑_最终版_打死不改(3).mp4" : "小亮剪辑_草稿(3).mp4"} exported={exported} />
          <ClipBin x={16} y={76} w={250} h={300} />
          <Phone x={545} y={76} w={190} h={340} scene={scene} />
          <AdjustPanel x={1010} y={76} w={254} h={300} flash={flash} sat={sat} zoom={0} speed={speed} satRed={satRed} satDisplay={satRed ? "爆表!!" : undefined} />
          <Timeline x={16} y={470} w={1248} h={234} playhead={playhead} clips={clips} keys={keys} />

          {/* robot + bubbles */}
          {f >= 44 && f < 760 ? (
            <Robot x={robotX} y={robotY} eyes={robotEyes as any} arms={robotArms as any} />
          ) : null}
          {f >= 50 && f < 100 ? <Bubble x={robotX + 60} y={robotY - 60} text="开工!" scale={pop(50)} /> : null}
          {f >= 150 && f < 185 ? <Bubble x={robotX + 60} y={robotY - 60} text="嗖!" scale={pop(150)} /> : null}
          {f >= 210 && f < 260 ? <Bubble x={robotX + 60} y={robotY - 60} text="哐当!" scale={pop(210)} /> : null}
          {f >= 260 && f < 300 ? <Bubble x={robotX + 60} y={robotY - 60} text="空色人间!" scale={pop(260)} size={22} /> : null}
          {f >= 348 && f < 380 ? <Bubble x={robotX + 60} y={robotY - 60} text="撤销!" scale={pop(348)} /> : null}
          {f >= 560 && f < 620 ? <Bubble x={robotX + 60} y={robotY - 70} text="卡点!" scale={pop(560)} /> : null}

          {/* Ctrl+Z key */}
          {f >= 350 && f < 380 ? (
            <div style={{ position: "absolute", left: 480, top: 400, transform: `scale(${pop(350)})`, transformOrigin: "center center" }}>
              <RoughRect x={0} y={0} w={110} h={44} seed={130} fill={C.white} strokeWidth={2.4} />
              <Txt x={0} y={9} width={110} align="center" text="Ctrl+Z" size={22} color={C.ink} font={F.mono} />
            </div>
          ) : null}

          {/* 已修正 stamp */}
          {f >= 330 && f < 362 ? <Stamp x={760} y={200} text="已修正" color="#3FA36B" scale={pop(330)} /> : null}

          {/* saturation pull arrow + big text */}
          {f >= 400 && f < 520 ? (
            <RoughArrow x1={robotX + 70} y1={robotY + 20} x2={1244} y2={234} seed={140} progress={iv(f, 400, 470, 0, 1)} />
          ) : null}
          {f >= 430 && f < 520 ? (
            <Txt x={430} y={80} text="饱和度:拉满" size={52} color={C.magenta} font={F.bold} outline={C.ink} rotate={-2} />
          ) : null}

          {/* export dialog */}
          {f >= 640 && f < 760 ? (
            <div style={{ opacity: exportOut }}>
              <ExportDialog progress={exportProgress} scale={exportIn} />
            </div>
          ) : null}
        </div>

        {/* ============ INTRO ============ */}
        {introOp > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: introOp }}>
            <NoteCard x={120} y={120} w={420} h={200} reveal={f >= 6 ? 2 : 1} lines={[
              { text: "qwen4 剪辑软件 · 小亮代剪", size: 30 },
              { text: "预览 / 卡点 / 直出 一条龙", size: 26, color: C.red },
            ]} />
          </div>
        ) : null}

        {/* ============ FINALE ============ */}
        {finOp > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: finOp }}>
            <NoteCard x={60} y={150} w={360} h={260} reveal={noteReveal} lines={[
              { text: "30 秒剪完,", size: 34 },
              { text: "qwen4", size: 62, font: F.script },
              { text: "qwen4-max", size: 34, font: F.script, color: C.red },
            ]} />
            <Phone x={470} y={100} w={280} h={480} scene="published" controls={false} />
            <div style={{ transform: `scale(${coolIn})`, transformOrigin: "center bottom", position: "absolute", left: 960, top: 440 }}>
              <Robot x={0} y={0} scale={1.3} eyes="cool" arms="down" />
            </div>
            {nailIn > 0 ? <Stamp x={980} y={180} text="拿捏了!" color={C.magenta} rotate={10} scale={nailIn} size={30} /> : null}
            <Txt x={60} y={430} text="— 小亮双工 ✦" size={24} color={C.inkSoft} />
          </div>
        ) : null}
      </AbsoluteFill>
    </FontGate>
  );
};
