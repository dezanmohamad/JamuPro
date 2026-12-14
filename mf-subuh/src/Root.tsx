import { BOCORAN_SCENES, BOCORAN_TOTAL, JerseyBocoran } from "./jersey/Bocoran";
import { JerseyThumb } from "./jersey/Thumb";
import { MainPagiSoreMalam, WAKTU_SCENES, WAKTU_TOTAL } from "./waktu/Waktu";
import { PitchTest } from "./waktu/PitchTest";
import { JerseyRahasia, RAHASIA_TOTAL } from "./jersey/Rahasia";
import { JerseyPolosan, POLOSAN_SCENES, POLOSAN_TOTAL } from "./jersey/Polosan";
import { JerseyTeaser1, TEASER1_DUR } from "./jersey/Teaser";
import {
  Gorengan100,
  GORENGAN_SCENES,
  GORENGAN_TOTAL,
} from "./gorengan/Gorengan";
import { FunFootballGaya, GAYA_SCENES, GAYA_TOTAL } from "./gaya/Gaya";
import { BgFutsal, BgKampung, BgMasjid, PropsSheet } from "./chibi/Sets";
import { ChibiSheet } from "./chibi/Sheet";
import { SemiA, SemiB, SemiC } from "./styles/Semi3D";
import {
  INTRO_DUR,
  LogoIntro,
  LogoOutro,
  LogoStill,
  OUTRO_DUR,
} from "./logo/Logo";
import { CharSheet } from "./three/CharSheet";
import { DuluVsSekarangPikto, PICTO_SCENES, PICTO_TOTAL } from "./picto";
import { StylePictoFull1, StylePictoFull2 } from "./styles/Styles5";
import { StyleBean, StyleGeo, StyleMono, StylePicto } from "./styles/Styles4";
import {
  StyleAnimals,
  StyleNeon,
  StyleOrigami,
  StyleWood,
} from "./styles/Styles3";
import { Composition, Folder, Still } from "remotion";
import {
  StyleClay,
  StyleDoodle,
  StylePixel,
  StyleWayang,
} from "./styles/Styles2";
import { StyleChalk, StyleComic, StylePaper, StyleRiso } from "./styles/Styles";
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
      <Folder name="ContohGaya">
        <Still
          id="Gaya-A-Kapur"
          component={StyleChalk}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-B-Kertas"
          component={StylePaper}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-C-Riso"
          component={StyleRiso}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-D-Komik"
          component={StyleComic}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-E-Wayang"
          component={StyleWayang}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-F-Pixel"
          component={StylePixel}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-G-Clay"
          component={StyleClay}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-H-Pulpen"
          component={StyleDoodle}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-I-Neon"
          component={StyleNeon}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-J-Origami"
          component={StyleOrigami}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-K-Kayu"
          component={StyleWood}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-L-Hewan"
          component={StyleAnimals}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-M-Piktogram"
          component={StylePicto}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-N-Kacang"
          component={StyleBean}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-O-Garis"
          component={StyleMono}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-P-Geometris"
          component={StyleGeo}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-Q1-PiktoWarna"
          component={StylePictoFull1}
          width={1080}
          height={1920}
        />
        <Still
          id="Gaya-Q2-PiktoWarna"
          component={StylePictoFull2}
          width={1080}
          height={1920}
        />
        <Still
          id="CharSheet"
          component={CharSheet}
          width={1080}
          height={1920}
        />
        <Still id="Semi-A-Pikto" component={SemiA} width={1080} height={1920} />
        <Still
          id="Semi-B-Papercut"
          component={SemiB}
          width={1080}
          height={1920}
        />
        <Still
          id="Semi-C-Isometrik"
          component={SemiC}
          width={1080}
          height={1920}
        />
        <Still
          id="Chibi-Sheet"
          component={ChibiSheet}
          width={1080}
          height={1920}
        />
        <Still
          id="Chibi-Props"
          component={PropsSheet}
          width={1080}
          height={1920}
        />
        <Still
          id="Chibi-BG-Futsal"
          component={BgFutsal}
          width={1080}
          height={1920}
        />
        <Still
          id="Chibi-BG-Kampung"
          component={BgKampung}
          width={1080}
          height={1920}
        />
        <Still
          id="Chibi-BG-Masjid"
          component={BgMasjid}
          width={1080}
          height={1920}
        />
      </Folder>
      <Composition
        id="DuluVsSekarangPikto"
        component={DuluVsSekarangPikto}
        durationInFrames={PICTO_TOTAL}
        {...base}
      />
      <Folder name="PiktoScenes">
        {PICTO_SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
      <Folder name="Logo">
        <Composition
          id="Logo-Intro"
          component={LogoIntro}
          durationInFrames={INTRO_DUR}
          {...base}
        />
        <Composition
          id="Logo-Outro"
          component={LogoOutro}
          durationInFrames={OUTRO_DUR}
          {...base}
        />
        <Still
          id="Logo-Check"
          component={LogoStill}
          width={1080}
          height={1080}
        />
      </Folder>
      <Composition
        id="FunFootballGaya"
        component={FunFootballGaya}
        durationInFrames={GAYA_TOTAL}
        {...base}
      />
      <Folder name="GayaScenes">
        {GAYA_SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
      <Composition
        id="Gorengan100"
        component={Gorengan100}
        durationInFrames={GORENGAN_TOTAL}
        {...base}
      />
      <Folder name="GorenganScenes">
        {GORENGAN_SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
      <Composition
        id="Jersey-Teaser1"
        component={JerseyTeaser1}
        durationInFrames={TEASER1_DUR}
        {...base}
      />
      <Composition
        id="Jersey-Polosan"
        component={JerseyPolosan}
        durationInFrames={POLOSAN_TOTAL}
        {...base}
      />
      <Folder name="PolosanScenes">
        {POLOSAN_SCENES.map(({ id, C, dur }) => (
          <Composition
            key={id}
            id={id}
            component={C}
            durationInFrames={dur}
            {...base}
          />
        ))}
      </Folder>
      <Composition
        id="Jersey-Rahasia"
        component={JerseyRahasia}
        durationInFrames={RAHASIA_TOTAL}
        {...base}
      />
      <Still
        id="Pitch-Pagi"
        component={PitchTest}
        width={1080}
        height={1920}
        defaultProps={{ time: "morning" as const }}
      />
      <Still
        id="Pitch-Sore"
        component={PitchTest}
        width={1080}
        height={1920}
        defaultProps={{ time: "evening" as const }}
      />
      <Still
        id="Pitch-Malam"
        component={PitchTest}
        width={1080}
        height={1920}
        defaultProps={{ time: "night" as const }}
      />
      <Composition id="Main-Pagi-Sore-Malam" component={MainPagiSoreMalam} durationInFrames={WAKTU_TOTAL} fps={30} width={1080} height={1920} />
      {WAKTU_SCENES.map((s) => (
        <Composition key={s.id} id={s.id} component={s.C} durationInFrames={s.dur} fps={30} width={1080} height={1920} />
      ))}
      <Still id="Thumb-Jersey-Rahasia" component={JerseyThumb} width={1080} height={1920} />
      <Composition id="Jersey-Bocoran" component={JerseyBocoran} durationInFrames={BOCORAN_TOTAL} fps={30} width={1080} height={1920} />
      {BOCORAN_SCENES.map((s) => (
        <Composition key={s.id} id={s.id} component={s.C} durationInFrames={s.dur} fps={30} width={1080} height={1920} />
      ))}
    </>
  );
};
