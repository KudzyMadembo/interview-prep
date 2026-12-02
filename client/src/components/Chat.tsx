import { useEffect, useRef, useState } from "react";
import { streamChat, ApiError } from "../api";
import type { ChatMessage } from "../api";
import { canListen, listen, speak, stopSpeaking } from "../lib/speech";
import type { Listener } from "../lib/speech";
import { useApp } from "../state";
import Markdown from "./Markdown";

export interface ChatHandle {
  messages: ChatMessage[];
}

/**
 * Reusable AI chat panel. role selects the server-side system prompt; context is passed through.
 * voice=true speaks assistant replies and offers a microphone.
 */
export default function Chat({
  role,
  company,
  context,
  voice = false,
  placeholder = "Ask the coach…",
  intro,
  initialMessages = [],
  onMessages,
  onAssistantDone,
  disabled = false,
  compact = false,
}: {
  role: string;
  company?: string;
  context?: Record<string, unknown>;
  voice?: boolean;
  placeholder?: string;
  intro?: string;
  initialMessages?: ChatMessage[];
  onMessages?: (m: ChatMessage[]) => void;
  onAssistantDone?: (text: string, all: ChatMessage[]) => void;
  disabled?: boolean;
  compact?: boolean;
}) {
  const { state, toast, setting } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const listener = useRef<Listener | null>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const voiceOn = voice && setting("voice", "on") !== "off";

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, interim]);
  useEffect(() => () => stopSpeaking(), []);

  const aiOff = state && !state.ai.configured;

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    stopSpeaking();
    const next: ChatMessage[] = [...messages, { role: "user", content: t }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setDraft("");
    setInterim("");
    setBusy(true);
    let acc = "";
    try {
      const r = await streamChat({ role, company, context, messages: next }, (tok) => {
        acc += tok;
        setMessages([...next, { role: "assistant", content: acc }]);
      });
      const all: ChatMessage[] = [...next, { role: "assistant", content: r.text }];
      setMessages(all);
      onMessages?.(all);
      onAssistantDone?.(r.text, all);
      if (voiceOn) void speak(r.text);
      if (r.todayUsd !== undefined && r.capUsd !== undefined && r.todayUsd > r.capUsd * 0.8)
        toast(`AI spend today $${r.todayUsd.toFixed(2)} of $${r.capUsd.toFixed(2)}`, "warn");
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : String(e);
      setMessages([...next, { role: "assistant", content: `(coach unavailable: ${msg})` }]);
      toast(msg, "warn");
    } finally {
      setBusy(false);
    }
  }

  function toggleMic() {
    if (listening) {
      listener.current?.stop();
      return;
    }
    stopSpeaking();
    let collected = "";
    const l = listen(
      (t) => setInterim(t),
      (seg) => {
        collected = (collected + " " + seg).trim();
      },
      () => {
        setListening(false);
        setInterim("");
        if (collected.trim()) void send(collected);
      },
      (err) => {
        setListening(false);
        toast(`Microphone: ${err}`, "warn");
      },
    );
    if (!l) {
      toast("Speech recognition is not supported in this browser. Chrome or Safari works best.", "warn");
      return;
    }
    listener.current = l;
    setListening(true);
  }

  return (
    <div className="stack">
      {intro && <div className="msg system">{intro}</div>}
      {aiOff && (
        <div className="feedback wrong small">
          The AI coach is off: add <code>ANTHROPIC_API_KEY</code> to <code>.env</code> and restart the server. Everything else works without it.
        </div>
      )}
      <div className="chat" style={{ maxHeight: compact ? 320 : 520, overflowY: "auto", padding: "4px 2px" }}>
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.role === "assistant" ? <Markdown text={m.content || (busy && i === messages.length - 1 ? "…" : "")} /> : m.content}
          </div>
        ))}
        {interim && <div className="msg user muted">{interim}</div>}
        <div ref={bottom} />
      </div>
      <div className="row" style={{ alignItems: "flex-end" }}>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          rows={2}
          style={{ flex: 1, minHeight: 56 }}
          disabled={disabled || busy || Boolean(aiOff)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send(draft);
            }
          }}
        />
        {voice && canListen() && (
          <button type="button" className={`mic ${listening ? "on" : ""}`} onClick={toggleMic} disabled={disabled || busy || Boolean(aiOff)} title="Speak">
            🎤
          </button>
        )}
        <button type="button" className="btn-primary" onClick={() => void send(draft)} disabled={disabled || busy || !draft.trim() || Boolean(aiOff)}>
          Send
        </button>
      </div>
      <div className="tiny muted">Enter sends, Shift+Enter for a new line.{voice ? " Replies are spoken aloud; turn voice off in Settings." : ""}</div>
    </div>
  );
}
