"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import ChakraScene from "./ChakraScene";
import { useChakraChat } from "@/hooks/useChakraChat";
import { fetchInitialChakras, registerUser } from "@/lib/api/chakraApi";
import { ChakraInstruction, ChakraShapeConfig } from "@/types/chakra";

type Mode = "focusHeart" | "full";

type OnboardingStep = "email" | "nickname" | "done";

interface ChatBubble {
  sender: "system" | "user";
  text: string;
}

function applyInstructionToChakras(
  chakras: ChakraShapeConfig[],
  instruction: ChakraInstruction,
) {
  const updates = new Map(instruction.actions.map((action) => [action.id, action]));
  return chakras.map((chakra) => {
    const action = updates.get(chakra.id);
    if (!action) return chakra;
    return {
      ...chakra,
      color: action.color ?? chakra.color,
      visible: action.visible ?? chakra.visible,
      intensity: action.intensity ?? chakra.intensity,
    };
  });
}

export default function ChakraExperience() {
  const [mode, setMode] = useState<Mode>("focusHeart");
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>("email");
  const [chatLog, setChatLog] = useState<ChatBubble[]>([
    {
      sender: "system",
      text: "Please insert your email to begin.",
    },
  ]);
  const [chakras, setChakras] = useState<ChakraShapeConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", nickname: "" });
  const [chatInput, setChatInput] = useState("");
  const [overlayMinimized, setOverlayMinimized] = useState(false);

  const handleInstruction = (instruction: ChakraInstruction) => {
    setChakras((prev) => applyInstructionToChakras(prev, instruction));
  };

  const { messages, sendMessage, isSending } = useChakraChat(handleInstruction);

  useEffect(() => {
    fetchInitialChakras()
      .then(setChakras)
      .finally(() => setLoading(false));
  }, []);

  const heartHint = useMemo(
    () => chakras.find((c) => c.chakraId === "heart")?.color ?? "#2ecc71",
    [chakras],
  );

  const handleChatSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    // Always append the user's message to the local chat log
    setChatLog((prev) => [...prev, { sender: "user", text: trimmed }]);

    // Step 1: collect email
    if (onboardingStep === "email") {
      setForm((prev) => ({ ...prev, email: trimmed }));
      setChatInput("");
      setChatLog((prev) => [
        ...prev,
        {
          sender: "system",
          text: "Thank you. Please insert your nickname.",
        },
      ]);
      setOnboardingStep("nickname");
      return;
    }

    // Step 2: collect nickname and register user
    if (onboardingStep === "nickname") {
      setForm((prev) => ({ ...prev, nickname: trimmed }));
      setChatInput("");
      setSubmitting(true);
      setFormError(null);

      try {
        await registerUser({ email: form.email, nickname: trimmed });

        // 🌟 Briefly brighten the heart chakra when onboarding completes
        const previousChakras = chakras; // snapshot before effect

        setChakras((prev) =>
          prev.map((chakra) =>
            chakra.chakraId === "heart" || chakra.id === "heart"
              ? { ...chakra, color: "#00ff66", intensity: 1 }
              : chakra,
          ),
        );

        // After 1.5s, revert heart chakra to original color + intensity
        setTimeout(() => {
          setChakras((current) =>
            current.map((chakra) => {
              const original = previousChakras.find((c) => c.id === chakra.id);
              return original
                ? {
                    ...chakra,
                    color: original.color,
                    intensity: original.intensity,
                  }
                : chakra;
            }),
          );
        }, 1500);

        setOnboardingStep("done");
        setMode("full");
        setChatLog((prev) => [
          ...prev,
          {
            sender: "system",
            text:
              "Beautiful. I have aligned your session and revealed all chakras. " +
              "You can now ask about colors, intensity, and guidance.",
          },
        ]);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Unable to save your info.";
        setFormError(message);
        setChatLog((prev) => [
          ...prev,
          {
            sender: "system",
            text: `There was a problem saving your info: ${message}`,
          },
        ]);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Step 3: normal chat with backend once onboarding is done
    if (onboardingStep === "done") {
      if (isSending) return;
      setChatInput("");
      sendMessage(trimmed);
    }
  };

  const chatDisabled = isSending || submitting;

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-950 text-white">
      {/* MAIN AREA: Three.js scene with overlays */}
      <div className="relative flex-1">
        <div
          className={
            overlayMinimized
              ? "h-screen w-full"
              : "h-[70vh] w-full"
          }
        >
          {!loading && chakras.length === 0 ? (
            <div className="flex h-full items-center justify-center text-slate-300">
              No chakra data yet.
            </div>
          ) : (
            <ChakraScene chakras={chakras} mode={mode} />
          )}
        </div>

        {/* OVERLAY: Floating chat messages over the scene (top layer) */}
        <div
          id="chat-overlay"
          className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-stretch gap-2 px-6 relative"
        >
          {/* Minimize/maximize bottom chat container */}
          <button
            type="button"
            className="pointer-events-auto absolute left-4 top-0 z-[2] text-xs bg-slate-800/80 text-white px-2 py-1 rounded hover:bg-slate-700"
            onClick={() => setOverlayMinimized((prev) => !prev)}
          >
            {overlayMinimized ? "+" : "–"}
          </button>

          {/* Floating messages */}
          {!overlayMinimized && (
            <>
              {onboardingStep !== "done"
                ? chatLog.slice(-5).map((bubble, index) => (
                    <div
                      key={index}
                      className={`max-w-md rounded-2xl border border-emerald-500/40 bg-slate-950/85 text-slate-100 px-4 py-2 text-sm shadow-lg ${
                        bubble.sender === "user" ? "self-end" : "self-start"
                      }`}
                    >
                      <p>{bubble.text}</p>
                    </div>
                  ))
                : messages.slice(-4).map((message, index) => (
                    <div
                      key={index}
                      className="self-start max-w-md rounded-2xl border border-emerald-500/40 bg-slate-950/85 text-slate-100 px-4 py-2 text-sm shadow-lg"
                    >
                      <p>{String((message as any).content ?? message)}</p>
                    </div>
                  ))}
            </>
          )}
        </div>
      </div>

      {/* BOTTOM: Chat Container Wrapper */}
      {true && (
        <div
          id="chat-container"
          className="fixed inset-x-0 bottom-0 z-[10] border-t border-slate-800/60 bg-slate-950/95 px-4 py-3"
        >
          <form
            onSubmit={handleChatSubmit}
            className="mx-auto flex max-w-3xl items-center gap-3"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="h-11 flex-1 rounded-xl border border-slate-700 bg-slate-900/90 px-3 text-sm text-white outline-none transition focus:border-emerald-400/80 disabled:cursor-not-allowed disabled:opacity-60"
              placeholder={
                mode === "focusHeart"
                  ? "Please insert your email to begin..."
                  : "Ask about your chakras, colors, or guidance..."
              }
              disabled={chatDisabled}
            />
            <button
              type="submit"
              disabled={chatDisabled}
              className="h-11 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
            >
              {isSending ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
