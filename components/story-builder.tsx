"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { looksLikeGibberish } from "@/lib/story-safety";

const placeholders = ["a dragon", "chocolate", "the moon", "my dog", "a pirate", "a volcano", "dancing", "rain", "a secret castle", "a friendly robot"];
const moods = ["😄 Funny", "🪄 Magical", "🚀 Adventure", "🐾 Animal", "🔍 Mystery", "🌈 Surprise Me"];
const icons = ["🥭", "🐒", "🌧️", "🌙", "🦄", "🍪", "🎈", "🐾", "🌋", "🚀"];

export function StoryBuilder() {
  const [ideas, setIdeas] = useState<string[]>(Array(6).fill(""));
  const [mood, setMood] = useState("🌈 Surprise Me");
  const [length, setLength] = useState("Standard");
  const [error, setError] = useState("");
  const [showGibberish, setShowGibberish] = useState(false);
  const [loading, setLoading] = useState(false);
  const pendingStoryId = useRef<string | null>(null);
  const router = useRouter();
  const update = (index: number, value: string) => setIdeas((old) => old.map((idea, i) => i === index ? value : idea));

  async function create() {
    const valid = ideas.map((idea) => idea.trim()).filter(Boolean);
    if (valid.length < 3) { setError("Choose at least 3 fun ideas before we start the story machine!"); return; }
    if (valid.some(looksLikeGibberish)) { setShowGibberish(true); return; }
    setError(""); setLoading(true);
    try {
      pendingStoryId.current ??= crypto.randomUUID();
      const response = await fetch("/api/create-story", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ideas: valid, mood, length, storyId: pendingStoryId.current }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      pendingStoryId.current = null;
      router.push(`/stories/${data.id}`); router.refresh();
    } catch (reason) {
      setError(reason instanceof Error && reason.message ? reason.message : "Oops! Our story machine got a little tangled. Let’s try again. ✨");
      setLoading(false);
    }
  }

  return <section className="card relative overflow-hidden p-5 sm:p-8">
    <i className="spark right-8 top-6">✦</i>
    <h2 className="text-2xl font-black">Build Your Story 🪄</h2>
    <p className="mt-1 font-bold text-ink/65">Tell us some things you’d like to see in your story.</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-2">{ideas.map((idea, index) => <div key={index} className="flex items-center gap-2 rounded-2xl border bg-cream px-3 py-2"><span aria-hidden="true">{icons[index]}</span><input aria-label={`Story idea ${index + 1}`} value={idea} onChange={(event) => update(index, event.target.value.slice(0, 60))} placeholder={placeholders[index]} className="min-w-0 flex-1 bg-transparent py-1 font-bold outline-none" />{ideas.length > 3 && <button onClick={() => setIdeas((old) => old.filter((_, i) => i !== index))} aria-label={`Remove idea ${index + 1}`} className="grid size-7 place-items-center rounded-full text-ink/50 hover:bg-white">×</button>}</div>)}</div>
    {ideas.length < 10 && <button onClick={() => setIdeas((old) => [...old, ""])} className="mt-4 font-black text-lilac">＋ Add another idea</button>}
    <fieldset className="mt-7"><legend className="font-black">Story mood <span className="font-normal text-ink/55">(optional)</span></legend><div className="mt-3 flex flex-wrap gap-2">{moods.map((option) => <button key={option} onClick={() => setMood(option)} className={`rounded-xl border px-3 py-2 text-sm font-extrabold ${mood === option ? "border-lilac bg-[#eeeaff] text-lilac" : "bg-white"}`}>{option}</button>)}</div></fieldset>
    <fieldset className="mt-6"><legend className="font-black">Story length</legend><div className="mt-2 flex gap-2">{["Short", "Standard"].map((option) => <button key={option} onClick={() => setLength(option)} className={`rounded-xl border px-4 py-2 text-sm font-extrabold ${length === option ? "border-lilac bg-[#eeeaff] text-lilac" : "bg-white"}`}>{option}</button>)}</div></fieldset>
    {error && <p role="alert" className="mt-5 rounded-2xl bg-coral/15 p-3 text-sm font-bold text-[#9b3d39]">{error}</p>}
    <button disabled={loading} onClick={create} className="btn-primary mt-7 w-full py-4 text-lg">{loading ? "✨ Your story is coming to life…" : "✨ CREATE MY STORY"}</button>
    {loading && <div className="mt-5 rounded-2xl bg-[#f1edff] p-4 text-center font-black text-lilac"><span className="text-2xl">🥭　🐒　🌧️　📖</span><p className="mt-2">Mixing your ideas and waking up the storyteller…</p></div>}
    {showGibberish && <div role="dialog" aria-modal="true" aria-labelledby="gibberish-title" className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-5"><div className="card max-w-sm p-7 text-center shadow-2xl"><span className="text-5xl">🧩</span><h3 id="gibberish-title" className="mt-3 text-2xl font-black">That idea looks a little scrambled!</h3><p className="mt-3 font-bold text-ink/65">Try replacing it with a real word, place, animal, person, or wonderfully silly thing.</p><button autoFocus onClick={() => setShowGibberish(false)} className="btn-primary mt-6 w-full">Got it — I’ll fix it!</button></div></div>}
  </section>;
}
