import { GrainGradient } from "@paper-design/shaders-react";

/* A slow blue light behind the portrait, so the dark sweater separates from the black page. */
export default function CoverLight({ still }: { still: boolean }) {
  return (
    <GrainGradient
      style={{ width: "100%", height: "100%" }}
      colorBack="#08090b"
      colors={["#0d2fae", "#0a1f66", "#101a33"]}
      softness={1}
      intensity={0.28}
      noise={0.16}
      shape="corners"
      scale={1.35}
      speed={still ? 0 : 0.45}
      maxPixelCount={1_400_000}
    />
  );
}
