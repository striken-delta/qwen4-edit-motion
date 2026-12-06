import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

const FACES = `
@font-face { font-family: 'LongCang'; src: url('${staticFile("fonts/LongCang-Regular.ttf")}') format('truetype'); font-weight: 400; font-style: normal; }
@font-face { font-family: 'ZCOOL KuaiLe'; src: url('${staticFile("fonts/ZCOOLKuaiLe-Regular.ttf")}') format('truetype'); font-weight: 400; font-style: normal; }
@font-face { font-family: 'Caveat'; src: url('${staticFile("fonts/Caveat.ttf")}') format('truetype'); font-weight: 400 700; font-style: normal; }
`;

/** Blocks rendering until bundled fonts are ready (deterministic, no network). */
export const FontGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [handle] = useState(() => delayRender("Loading bundled fonts"));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      document.fonts.load("20px 'LongCang'"),
      document.fonts.load("20px 'ZCOOL KuaiLe'"),
      document.fonts.load("20px 'Caveat'"),
    ])
      .then(() => document.fonts.ready)
      .then(() => {
        if (!cancelled) {
          setReady(true);
          continueRender(handle);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReady(true);
          continueRender(handle);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  return (
    <>
      <style>{FACES}</style>
      {ready ? children : null}
    </>
  );
};
