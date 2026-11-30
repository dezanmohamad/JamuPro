import { Composition, Folder } from "remotion";
import { MainVideo, TOTAL } from "./MainVideo";
import { SCENES } from "./scenes";
import { DULU_SCENES, DULU_TOTAL, DuluVsSekarang } from "./dulu";

const base = { fps: 30, width: 1080, height: 1920 } as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MFvsSubuh"
        component={MainVideo}
        durationInFrames={TOTAL}
        {...base}
      />
      <Composition
        id="DuluVsSekarang"
        component={DuluVsSekarang}
        durationInFrames={DULU_TOTAL}
        {...base}
      />
      <Folder name="Scenes">
        {SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
      <Folder name="DuluScenes">
        {DULU_SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
    </>
  );
};
