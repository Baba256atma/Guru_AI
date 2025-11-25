"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";

import ChakraMesh from "./ChakraMesh";
import { ChakraShapeConfig } from "@/types/chakra";

type ChakraSceneProps = {
  chakras: ChakraShapeConfig[];
  mode: "focusHeart" | "full";
  onSelectChakra?: (id: string) => void;
};

export default function ChakraScene({
  chakras,
  mode,
  onSelectChakra,
}: ChakraSceneProps) {
  const visibleChakras = useMemo(() => {
    const filtered =
      mode === "focusHeart"
        ? chakras.filter((chakra) => chakra.chakraId === "heart")
        : chakras;

    return filtered.filter((chakra) => chakra.visible !== false);
  }, [chakras, mode]);

  const cameraPosition: [number, number, number] =
    mode === "focusHeart" ? [0, 0, 9] : [0, 4, 16];

  return (
    <div className="h-full w-full bg-gradient-to-b from-slate-950 via-slate-900 to-black">
      <Canvas camera={{ position: cameraPosition, fov: 55 }}>
        <color attach="background" args={["#05060a"]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 4]} intensity={1.1} />
        <pointLight position={[-4, -2, -6]} intensity={0.5} />

        <OrbitControls enablePan={false} minDistance={4} maxDistance={30} />

        {visibleChakras.map((config) => (
          <ChakraMesh
            key={config.id}
            config={config}
            onClick={onSelectChakra}
          />
        ))}
      </Canvas>
    </div>
  );
}
