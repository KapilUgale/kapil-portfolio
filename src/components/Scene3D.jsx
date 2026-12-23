
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import { useRef } from "react";

function Orb() {
  const mesh = useRef(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.pointer.y * 0.25;
    mesh.current.rotation.y = state.pointer.x * 0.3 +
      state.clock.elapsedTime * 0.12;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
      <mesh ref={mesh} scale={1.65}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#8156ef"
          emissive="#32106c"
          emissiveIntensity={0.65}
          roughness={0.16}
          metalness={0.7}
          distort={0.38}
          speed={2.5}
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-[380px] md:h-[520px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[4, 3, 4]} intensity={35} color="#a78bfa" />
        <pointLight position={[-4, -3, 2]} intensity={20} color="#2563eb" />
        <Orb />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
