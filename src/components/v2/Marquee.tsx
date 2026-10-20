"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const styles = ["Hatha", "Ashtanga Vinyasa", "Kundalini", "Pranayama", "Meditation", "Yin", "Mantra", "Philosophy", "Anatomy", "Sound Healing"];

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const row = [...styles, ...styles];
  return (
    <div className="group relative flex items-center overflow-hidden bg-teal text-white">
      <p className="sr-only">Styles taught: {styles.join(", ")}</p>
      <div className="min-w-0 flex-1 overflow-hidden py-4">
        <ul
          aria-hidden
          className={`marquee-track flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none ${paused ? "[animation-play-state:paused]" : ""}`}
        >
          {row.map((s, i) => (
            <li key={i} className="flex items-center text-3xl font-bold uppercase tracking-wide whitespace-nowrap lg:text-4xl">
              <span className="px-6">{s}</span>
              <span className="size-2.5 rotate-45 bg-pink" />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label="Pause scrolling styles"
        className="mr-3 grid size-11 shrink-0 place-items-center rounded-full bg-teal-deep text-white transition-colors hover:bg-teal-ink motion-reduce:hidden lg:mr-5"
      >
        {paused ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}
      </button>
    </div>
  );
}
