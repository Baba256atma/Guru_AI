export type ChakraId =
  | "root"
  | "sacral"
  | "solar_plexus"
  | "heart"
  | "throat"
  | "third_eye"
  | "crown";

export type ChakraShapeType = "sphere" | "tube" | "ring" | "custom";

export interface ChakraShapeConfig {
  id: string;
  chakraId: ChakraId;
  shape: ChakraShapeType;
  position: [number, number, number];
  color: string;
  radius?: number;
  height?: number;
  wobble?: boolean;
  visible?: boolean;
  intensity?: number;
}

export interface ChakraAction {
  id: string;
  intensity?: number;
  visible?: boolean;
  color?: string;
}

export interface ChakraInstruction {
  actions: ChakraAction[];
  messageForUser: string;
}
