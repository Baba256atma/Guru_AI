"use client";

import SphereShape from "./shapes/SphereShape";
import { ChakraShapeConfig } from "@/types/chakra";

type ChakraMeshProps = {
  config: ChakraShapeConfig;
  onClick?: (id: string) => void;
};

export default function ChakraMesh({ config, onClick }: ChakraMeshProps) {
  const {
    shape,
    position,
    color,
    radius = 1,
    wobble,
    visible = true,
  } = config;

  if (!visible) return null;

  const handleClick = () => {
    onClick?.(config.id);
  };

  return (
    <group position={position} onClick={handleClick}>
      {shape === "sphere" && (
        <SphereShape radius={radius} color={color} wobble={wobble} />
      )}
    </group>
  );
}
