"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import ChakraScene from "./ChakraScene";
import ChatPanel from "./ChatPanel";
import { useChakraChat } from "@/hooks/useChakraChat";
import { fetchInitialChakras, registerUser } from "@/lib/api/chakraApi";
import { ChakraInstruction, ChakraShapeConfig } from "@/types/chakra";

type Mode = "focusHeart" | "full";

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
  const [chakras, setChakras] = useState<ChakraShapeConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", nickname: "" });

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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setFormError(null);
    setSubmitting(true);
    try {
      await registerUser({ email: form.email, nickname: form.nickname });
      setMode("full");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to save your info.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white lg:flex-row">
      <div className="flex-1">
        <div className="h-[60vh] lg:h-screen">
          {!loading && chakras.length === 0 ? (
            <div className="flex h-full items-center justify-center text-slate-300">
              No chakra data yet.
            </div>
          ) : (
            <ChakraScene
              chakras={chakras}
              mode={mode}
            />
          )}
        </div>
        <div className="border-t border-slate-800/60 bg-slate-900/40 px-6 py-4 text-sm text-slate-300">
          {mode === "focusHeart" ? (
            <span>
              Centered on your heart chakra{" "}
              <span className="font-semibold" style={{ color: heartHint }}>
                ({heartHint})
              </span>{" "}
              — complete onboarding to reveal the full field.
            </span>
          ) : (
            <span>Full chakra field unlocked. Adjust with chat on the right.</span>
          )}
        </div>
      </div>

      <div className="w-full border-l border-slate-800/60 bg-slate-900/60 p-6 lg:w-[420px] lg:min-h-screen">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Onboarding
          </p>
          <h2 className="text-xl font-semibold text-white">
            Step into the visualization
          </h2>
          <p className="text-sm text-slate-300">
            Share your email + nickname. We will keep your session aligned and
            then reveal all chakras.
          </p>
        </div>

        {mode === "focusHeart" && (
          <form
            onSubmit={handleSubmit}
            className="mb-6 space-y-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 shadow-lg"
          >
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                className="h-11 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 text-sm text-white outline-none transition focus:border-emerald-400/70"
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Nickname
              </label>
              <input
                required
                value={form.nickname}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nickname: e.target.value }))
                }
                className="h-11 w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 text-sm text-white outline-none transition focus:border-emerald-400/70"
                placeholder="sunbeam, seeker..."
              />
            </div>

            {formError && (
              <p className="text-sm text-red-300">{formError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="h-11 w-full rounded-xl bg-emerald-500 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
            >
              {submitting ? "Aligning..." : "Reveal all chakras"}
            </button>
          </form>
        )}

        {mode === "full" && (
          <div className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-50">
            All chakras visible. Chat to guide color or intensity shifts.
          </div>
        )}

        <div className="h-[420px] lg:h-[calc(100vh-260px)]">
          <ChatPanel
            messages={messages}
            onSend={sendMessage}
            isSending={isSending}
            disabled={mode === "focusHeart" && submitting}
          />
        </div>
      </div>
    </div>
  );
}
