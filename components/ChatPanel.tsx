"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { ChatMessage } from "@/hooks/useChakraChat";

type ChatPanelProps = {
  title?: string;
  messages: ChatMessage[];
  onSend: (text: string) => void;
  isSending?: boolean;
  disabled?: boolean;
};

export default function ChatPanel({
  title = "Chakra Guide",
  messages,
  onSend,
  isSending = false,
  disabled = false,
}: ChatPanelProps) {
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const placeholder = useMemo(
    () =>
      disabled
        ? "Complete onboarding to chat."
        : "Share how you're feeling...",
    [disabled],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim() || disabled) return;
    onSend(draft);
    setDraft("");
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200/30 bg-slate-900/60 p-4 shadow-xl backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {title}
          </p>
          <p className="text-sm text-slate-200">
            Guided responses adjust the chakra field.
          </p>
        </div>
        {isSending && (
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-200">
            syncing…
          </span>
        )}
      </div>

      <div
        ref={listRef}
        className="flex-1 space-y-2 overflow-y-auto rounded-xl bg-slate-950/60 p-3"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
              message.sender === "user"
                ? "ml-auto bg-emerald-500/20 text-emerald-50"
                : "bg-slate-800/80 text-slate-100"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <form className="mt-3 flex gap-2" onSubmit={handleSubmit}>
        <input
          className="h-11 flex-1 rounded-xl border border-slate-600/40 bg-slate-800/80 px-3 text-sm text-white outline-none transition focus:border-emerald-400/80"
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled || isSending}
          className="h-11 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          Send
        </button>
      </form>
    </div>
  );
}
