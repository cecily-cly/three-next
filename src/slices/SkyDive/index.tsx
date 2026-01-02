"use client";

import { Bounded } from "@/components/Bounded";
import Scene from "./Scene";
import { View } from "@react-three/drei";
/**
 * Props for `SkyDive`.
 */
export type SkyDiveProps = {
  slice: {
    slice_type: string;
    variation: string;
    primary: {
      sentence: string;
      flavor: string;
    };
    items: any[];
  };
};

/**
 * Component for "SkyDive" Slices.
 */
const SkyDive = ({ slice }: SkyDiveProps): JSX.Element => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="skydive h-screen"
    >
      {/*  */}
      {/* <div>这里是测试</div> */}
      {/* <h2 className="sr-only">{slice.primary.sentence}</h2> */}
      <View className="h-screen w-screen">
        <Scene
          sentence={slice.primary.sentence}
        />
      </View>
    </Bounded>
  );
};

export default SkyDive;
