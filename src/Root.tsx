import React from "react";
import { Composition } from "remotion";
import { QwenEdit } from "./QwenEdit";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QwenEdit"
        component={QwenEdit}
        durationInFrames={900}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
