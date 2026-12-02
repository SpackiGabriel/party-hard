import { OrbitControls } from "@react-three/drei";

export function Scene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 5, 4]} intensity={2.5} />
      <mesh rotation={[0.35, 0.5, 0]}>
        <torusKnotGeometry args={[0.65, 0.19, 72, 12]} />
        <meshStandardMaterial color="#bcbcbc" metalness={0.25} roughness={0.45} />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} enableDamping={false} />
    </>
  );
}
