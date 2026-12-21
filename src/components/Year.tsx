"use client";
import { useEffect, useState } from "react";

/** Current year, refreshed in the browser so a static build never shows a stale year. */
export function Year({ initial }: { initial: number }) {
  const [y, setY] = useState(initial);
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y}</span>;
}
