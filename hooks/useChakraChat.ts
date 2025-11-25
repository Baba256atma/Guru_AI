"use client";

import { useState } from "react";
import { ChakraInstruction } from "@/types/chakra";

export type ChatMessage = {
  id: string;
  sender: "user" | "bot";
  text: string;
};

export function useChakraChat(
  onInstruction?: (instruction: ChakraInstruction) => void,
) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "bot-intro",
      sender: "bot",
      text: "Welcome — share how you feel, and we will gently adjust the chakra field.",
    },
  ]);
  const [isSending, setIsSending] = useState(false);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsSending(true);

    // Placeholder bot reply and a tiny chakra adjustment to keep the flow visible.
    setTimeout(() => {
      const instruction: ChakraInstruction = {
        actions: [
          { id: "heart", intensity: 1, color: "#50fa7b" },
          { id: "third_eye", intensity: 0.9, visible: true },
        ],
        messageForUser: "Taking a slow breath — heart and third eye opening softly.",
      };

      onInstruction?.(instruction);

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: instruction.messageForUser,
        },
      ]);
      setIsSending(false);
    }, 450);
  };

  return {
    messages,
    isSending,
    sendMessage,
  };
}
