import { Canvas } from "@react-three/fiber";
import { Scene } from "./Scene";

export default function Experience() {
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, coarsePointer ? 1.25 : 1.5]}
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      gl={{ antialias: false, alpha: true, powerPreference: "default" }}
      fallback={null}
    >
      <Scene />
    </Canvas>
  );
}
