"use client";

import { useRef, type KeyboardEvent } from "react";

/**
 * WAI-ARIA tabs keyboard support: ArrowLeft/ArrowRight/Home/End move focus and
 * select (automatic activation). Pair with tabIndex={selected ? 0 : -1} on each tab.
 */
export function useRovingTabs<K extends string>(keys: readonly K[], active: K, setActive: (k: K) => void) {
  const refs = useRef<Partial<Record<K, HTMLButtonElement | null>>>({});

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const i = keys.indexOf(active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % keys.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + keys.length) % keys.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = keys.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const k = keys[next];
    setActive(k);
    const el = refs.current[k];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const register = (k: K) => (el: HTMLButtonElement | null) => {
    refs.current[k] = el;
  };

  return { onKeyDown, register };
}
