"use client";

import { useEffect, useRef, useState } from "react";
import { AudioPlayer } from "@/components/audio-player";

export function StoryReader({ text }: { text: string }) {
  const [activeWord, setActiveWord] = useState(-1);
  const activeRef = useRef<HTMLSpanElement | null>(null);
  const parts = text.split(/(\s+)/);
  let word = 0;
  useEffect(() => { activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [activeWord]);
  return <><p className="whitespace-pre-wrap font-[Playfair_Display] text-lg leading-9 text-ink sm:text-xl">{parts.map((part, index) => {
    if (/^\s+$/.test(part)) return part;
    const current = word++;
    return <span key={index} ref={current === activeWord ? activeRef : undefined} className={current === activeWord ? "rounded-md bg-sunshine px-0.5 text-ink transition-colors" : "transition-colors"}>{part}</span>;
  })}</p><div className="mt-10"><AudioPlayer text={text} onWordChange={setActiveWord} /></div></>;
}
