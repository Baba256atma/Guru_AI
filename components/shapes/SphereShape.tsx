import React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type SphereProps = {
  radius?: number;
  widthSegments?: number;
  heightSegments?: number;
  color?: string;
  position?: [number, number, number];
  wireframe?: boolean;
  wobble?: boolean;

  // ADVANCED PARTIAL-SPHERE CONTROLS
  phiStart?: number;
  phiLength?: number;
  thetaStart?: number;
  thetaLength?: number;
};

export default function SphereShape({
  radius = 2,
  widthSegments = 32,
  heightSegments = 16,
  color = "#00aaff",
  position = [0, 0, 0],
  wireframe = false,
  wobble = false,

  phiStart = 0,
  phiLength = Math.PI * 2,
  thetaStart = 0,
  thetaLength = Math.PI,
}: SphereProps) {
  const meshRef = React.useRef<THREE.Mesh>(null!);

  // Optional animation
  useFrame((_, delta) => {
    if (!wobble) return;
    meshRef.current.rotation.y += delta * 0.4;
    meshRef.current.rotation.x += delta * 0.25;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry
        args={[
          radius,
          widthSegments,
          heightSegments,
          phiStart,
          phiLength,
          thetaStart,
          thetaLength,
        ]}
      />
      <meshStandardMaterial color={color} wireframe={wireframe} />
    </mesh>
  );
}