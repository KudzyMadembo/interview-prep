/* Browser Web Speech API wrappers. Swappable later for a paid voice. */

type RecognitionCtor = new () => SpeechRecognitionLike;
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

function ctor(): RecognitionCtor | null {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const canListen = (): boolean => ctor() !== null;
export const canSpeak = (): boolean => typeof window !== "undefined" && "speechSynthesis" in window;

let preferredVoice: SpeechSynthesisVoice | null = null;
function pickVoice(): SpeechSynthesisVoice | null {
  if (preferredVoice) return preferredVoice;
  const voices = window.speechSynthesis.getVoices();
  const en = voices.filter((v) => v.lang.startsWith("en"));
  preferredVoice =
    en.find((v) => /Samantha|Daniel|Google UK English Male|Google US English|Karen|Moira/.test(v.name)) ?? en[0] ?? voices[0] ?? null;
  return preferredVoice;
}

/** Speaks text; resolves when finished (or immediately if unsupported/muted). Markdown is stripped. */
export function speak(text: string, opts: { rate?: number; enabled?: boolean } = {}): Promise<void> {
  if (!canSpeak() || opts.enabled === false) return Promise.resolve();
  const clean = text
    .replace(/```[\s\S]*?```/g, " code block omitted. ")
    .replace(/[*_#>`]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .trim();
  if (!clean) return Promise.resolve();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = opts.rate ?? 1.02;
    const v = pickVoice();
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });
}
export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

export interface Listener {
  stop: () => void;
  abort: () => void;
}

/** Continuous dictation. onInterim gets the live transcript; onFinal gets each finished segment. */
export function listen(
  onInterim: (text: string) => void,
  onFinal: (text: string) => void,
  onEnd: () => void,
  onError?: (err: string) => void,
): Listener | null {
  const C = ctor();
  if (!C) return null;
  const r = new C();
  r.lang = "en-US";
  r.continuous = true;
  r.interimResults = true;
  let finalSoFar = "";
  r.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i];
      const t = res[0].transcript;
      if (res.isFinal) {
        finalSoFar += t + " ";
        onFinal(t.trim());
      } else interim += t;
    }
    onInterim((finalSoFar + interim).trim());
  };
  r.onend = () => onEnd();
  r.onerror = (e) => onError?.(e.error);
  r.start();
  return { stop: () => r.stop(), abort: () => r.abort() };
}
