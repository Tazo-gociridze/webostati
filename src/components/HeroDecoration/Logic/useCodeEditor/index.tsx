"use client";
import { useState, useEffect } from "react";

export const CODE_LINES = [
  "// webostati — web studio",
  "",
  "const studio = {",
  '  name: "webostati",',
  '  stack: ["Next.js", "React"],',
  "  seo: true,",
  "  speed: 100,",
  '  support: "24/7",',
  "}",
  "",
  "export default studio",
];

export const FULL_CODE = CODE_LINES.join("\n");

export function charDelay(ch: string): number {
  if (ch === "\n") return 200;
  if (ch === "," || ch === ";") return 80;
  if (ch === '"') return 60;
  return 42;
}

export function useCodeEditor() {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (typed >= FULL_CODE.length) {
      const reset = setTimeout(() => setTyped(0), 1800);
      return () => clearTimeout(reset);
    }
    const delay = charDelay(FULL_CODE[typed]);
    const t = setTimeout(() => setTyped((n) => n + 1), delay);
    return () => clearTimeout(t);
  }, [typed]);

  const visibleText = FULL_CODE.slice(0, typed);
  const visibleLines = visibleText.split("\n");
  const isComplete = typed >= FULL_CODE.length;
  const emptyRows = Math.max(0, CODE_LINES.length - visibleLines.length);

  return { visibleLines, isComplete, emptyRows, totalLines: CODE_LINES.length };
}
