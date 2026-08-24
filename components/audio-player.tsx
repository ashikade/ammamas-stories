"use client";

import { useEffect, useRef, useState } from "react";

function clock(value: number) { return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}`; }

function londonLadyVoice() {
  const preferred = ["google uk english female", "hazel", "sonia", "libby", "serena"];
  return window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("en-gb") && preferred.some((name) => voice.name.toLowerCase().includes(name)));
}

export function AudioPlayer({ text, onWordChange }: { text: string; onWordChange?: (index: number) => void }) {
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [voiceError, setVoiceError] = useState("");
  const duration = Math.max(20, Math.round(text.trim().split(/\s+/).length / 2.35));
  const stopTimer = () => { if (timer.current) clearInterval(timer.current); timer.current = null; };
  useEffect(() => () => { stopTimer(); window.speechSynthesis.cancel(); }, []);
  function beginTimer() { stopTimer(); timer.current = setInterval(() => setElapsed((value) => Math.min(duration, value + 0.5)), 500); }
  function play() {
    if (!("speechSynthesis" in window)) { setVoiceError("This browser cannot read stories aloud."); return; }
    if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); setPlaying(true); beginTimer(); return; }
    const voice = londonLadyVoice();
    if (!voice) { setVoiceError("A UK English female voice is not installed on this device. Add one in your device’s voice settings, then try again."); return; }
    setVoiceError(""); window.speechSynthesis.cancel(); setElapsed(0);
    const next = new SpeechSynthesisUtterance(text); next.lang = "en-GB"; next.rate = 0.84; next.pitch = 1; next.voice = voice;
    next.onboundary = (event) => { if (event.name === "word") onWordChange?.((text.slice(0, event.charIndex).match(/\S+/g) || []).length); };
    next.onend = () => { stopTimer(); setPlaying(false); setElapsed(duration); onWordChange?.(-1); };
    next.onerror = () => { stopTimer(); setPlaying(false); onWordChange?.(-1); };
    utterance.current = next; window.speechSynthesis.speak(next); setPlaying(true); beginTimer();
  }
  function pause() { window.speechSynthesis.pause(); stopTimer(); setPlaying(false); }
  function replay() { window.speechSynthesis.cancel(); stopTimer(); setPlaying(false); setElapsed(0); onWordChange?.(-1); setTimeout(play, 0); }
  return <div className="rounded-3xl bg-[#164E83] p-5 text-white"><div className="flex items-center gap-4"><button onClick={playing ? pause : play} className="grid size-14 shrink-0 place-items-center rounded-full bg-sunshine text-xl text-ink shadow-[0_4px_0_#d7a925]" aria-label={playing ? "Pause story" : "Play story"}>{playing ? "❚❚" : "▶"}</button><div className="min-w-0 flex-1"><div className="flex justify-between text-sm font-extrabold"><span>{playing ? "Now telling…" : "Ready to listen"}</span><span>{clock(elapsed)} / ~{clock(duration)}</span></div><progress aria-label="Estimated story progress" className="mt-2 h-2 w-full overflow-hidden rounded-full accent-sunshine" max={duration} value={elapsed} /></div><button onClick={replay} className="rounded-xl bg-white/10 px-3 py-2 text-sm font-black" aria-label="Replay story">↺</button></div><button onClick={playing ? pause : play} className="mt-4 w-full text-center text-sm font-black text-sunshine">{playing ? "⏸ PAUSE" : "▶ PLAY STORY"}</button><p className="mt-3 text-center text-xs font-bold text-white/65">Soft UK English female storyteller</p>{voiceError && <p role="alert" className="mt-3 rounded-xl bg-white/10 p-3 text-center text-xs font-bold text-white">{voiceError}</p>}</div>;
}
