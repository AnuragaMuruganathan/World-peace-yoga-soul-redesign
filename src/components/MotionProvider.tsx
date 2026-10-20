"use client";

import { MotionConfig } from "motion/react";

/** Makes every motion animation respect the visitor's reduced-motion setting. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
