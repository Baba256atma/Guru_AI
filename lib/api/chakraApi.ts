import { ChakraShapeConfig } from "@/types/chakra";

const BASE_CHAKRAS: ChakraShapeConfig[] = [
  {
    id: "root",
    chakraId: "root",
    shape: "sphere",
    position: [0, -6, 0],
    color: "#e63946",
    radius: 0.9,
    wobble: false,
  },
  {
    id: "sacral",
    chakraId: "sacral",
    shape: "sphere",
    position: [0, -4, 0],
    color: "#f77f00",
    radius: 0.95,
    wobble: false,
  },
  {
    id: "solar_plexus",
    chakraId: "solar_plexus",
    shape: "sphere",
    position: [0, -2, 0],
    color: "#fcbf49",
    radius: 1,
    wobble: false,
  },
  {
    id: "heart",
    chakraId: "heart",
    shape: "sphere",
    position: [0, 0, 0],
    color: "#2ecc71",
    radius: 1.2,
    wobble: true,
  },
  {
    id: "throat",
    chakraId: "throat",
    shape: "sphere",
    position: [0, 2, 0],
    color: "#1e90ff",
    radius: 1,
    wobble: false,
  },
  {
    id: "third_eye",
    chakraId: "third_eye",
    shape: "sphere",
    position: [0, 4, 0],
    color: "#5b3cc4",
    radius: 1,
    wobble: true,
  },
  {
    id: "crown",
    chakraId: "crown",
    shape: "sphere",
    position: [0, 6, 0],
    color: "#9b5de5",
    radius: 1,
    wobble: true,
  },
];

export async function fetchInitialChakras(): Promise<ChakraShapeConfig[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return BASE_CHAKRAS;
}

export async function registerUser(input: {
  email: string;
  nickname: string;
}): Promise<{ ok: boolean }> {
  // Placeholder for backend call.
  await new Promise((resolve) => setTimeout(resolve, 400));

  if (!input.email.includes("@")) {
    throw new Error("Please enter a valid email.");
  }

  return { ok: true };
}
