"use client";

import { motion } from "framer-motion";
import { useCodeEditor, CODE_LINES } from "./Logic/useCodeEditor";

// ─── Floating tech elements ────────────────────────────────────────────────────
const FLOATING = [
  { text: "<div />",   left: "4%",  top: "13%", opacity: 0.7,  size: 17, color: "#C8692B", dur: 8,  delay: 0,   rot: [-3, 3]  },
  { text: "() => {}",  left: "79%", top: "10%", opacity: 0.62, size: 16, color: "#2A8282", dur: 11, delay: 1.5, rot: [0, 0]   },
  { text: "useState",  left: "82%", top: "63%", opacity: 0.62, size: 15, color: "#C8692B", dur: 9,  delay: 2.2, rot: [2, -2]  },
  { text: "npm i",     left: "6%",  top: "71%", opacity: 0.65, size: 15, color: "#2A8282", dur: 10, delay: 0.8, rot: [0, 0]   },
  { text: "{ }",       left: "89%", top: "36%", opacity: 0.6,  size: 36, color: "#C8692B", dur: 13, delay: 3,   rot: [-4, 4]  },
  { text: "git push",  left: "2%",  top: "43%", opacity: 0.6,  size: 14, color: "#2A8282", dur: 8,  delay: 1.2, rot: [0, 0]   },
  { text: "</>",       left: "46%", top: "3%",  opacity: 0.65, size: 20, color: "#2A8282", dur: 9,  delay: 0.5, rot: [-2, 2]  },
  { text: "[ ]",       left: "13%", top: "87%", opacity: 0.63, size: 22, color: "#C8692B", dur: 7,  delay: 2,   rot: [3, -3]  },
  { text: "=>",        left: "60%", top: "90%", opacity: 0.6,  size: 26, color: "#2A8282", dur: 11, delay: 1.7, rot: [0, 0]   },
  { text: "async",     left: "26%", top: "2%",  opacity: 0.58, size: 15, color: "#C8692B", dur: 12, delay: 0.3, rot: [-1, 1]  },
  { text: "export",    left: "86%", top: "82%", opacity: 0.55, size: 15, color: "#2A8282", dur: 9,  delay: 2.8, rot: [0, 0]   },
  { text: "/* */",     left: "1%",  top: "27%", opacity: 0.55, size: 15, color: "#C8692B", dur: 10, delay: 1.8, rot: [-2, 2]  },
  { text: "return",    left: "72%", top: "93%", opacity: 0.55, size: 15, color: "#2A8282", dur: 8,  delay: 3.5, rot: [0, 0]   },
  { text: "type",      left: "92%", top: "18%", opacity: 0.58, size: 15, color: "#C8692B", dur: 10, delay: 0.7, rot: [2, -2]  },
  { text: ".tsx",      left: "2%",  top: "57%", opacity: 0.55, size: 17, color: "#2A8282", dur: 9,  delay: 2.4, rot: [0, 0]   },
  { text: "await",     left: "54%", top: "95%", opacity: 0.55, size: 15, color: "#C8692B", dur: 11, delay: 1.1, rot: [-1, 1]  },
] as const;

export function HeroFloating() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden>
      {/* Gradient orbs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 560, height: 400,
          top: "-10%", right: "-5%",
          background: "radial-gradient(ellipse, rgba(42,130,130,0.22) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 460, height: 380,
          bottom: "-10%", left: "-4%",
          background: "radial-gradient(ellipse, rgba(200,105,43,0.2) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{ scale: [1, 1.15, 1], x: [0, -14, 0], y: [0, 14, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Floating code tokens */}
      {FLOATING.map((el, i) => (
        <motion.span
          key={i}
          className="absolute font-mono font-bold tracking-tight"
          style={{ left: el.left, top: el.top, fontSize: el.size, color: el.color, opacity: el.opacity }}
          animate={{
            y: [0, -20, 0],
            rotate: el.rot[0] !== 0 ? [0, el.rot[0], 0, el.rot[1], 0] : 0,
            opacity: [el.opacity, Math.min(1, el.opacity * 1.3), el.opacity],
          }}
          transition={{ duration: el.dur, delay: el.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {el.text}
        </motion.span>
      ))}
    </div>
  );
}

// ─── Syntax highlighter ────────────────────────────────────────────────────────
function HighlightedLine({ text }: { text: string }) {
  if (text === "") return <span className="opacity-0 select-none">.</span>;

  if (text.trimStart().startsWith("//")) {
    return <span style={{ color: "#5c7a6e", fontStyle: "italic" }}>{text}</span>;
  }

  type Token = { t: string; c: string };
  const out: Token[] = [];
  let rest = text;

  while (rest.length > 0) {
    const strM = rest.match(/^("(?:[^"\\]|\\.)*")/);
    if (strM) { out.push({ t: strM[1], c: "#D97706" }); rest = rest.slice(strM[1].length); continue; }
    const kwM = rest.match(/^(const|export|default|true|false)\b/);
    if (kwM) { out.push({ t: kwM[1], c: "#C8692B" }); rest = rest.slice(kwM[1].length); continue; }
    const numM = rest.match(/^(\d+)/);
    if (numM) { out.push({ t: numM[1], c: "#C8692B" }); rest = rest.slice(numM[1].length); continue; }
    const propM = rest.match(/^([a-zA-Z_$][a-zA-Z0-9_$]*)(?=\s*:)/);
    if (propM) { out.push({ t: propM[1], c: "#2A8282" }); rest = rest.slice(propM[1].length); continue; }
    out.push({ t: rest[0], c: "#374151" });
    rest = rest.slice(1);
  }

  return <>{out.map((tok, i) => <span key={i} style={{ color: tok.c }}>{tok.t}</span>)}</>;
}

function BlinkingCursor() {
  return (
    <motion.span
      className="inline-block w-0.5 h-3.5 bg-[#C8692B] ml-px align-middle"
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.65, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
    />
  );
}

// ─── Typing code editor ────────────────────────────────────────────────────────
export function CodeEditor() {
  const { visibleLines, isComplete, emptyRows, totalLines } = useCodeEditor();

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl overflow-hidden"
      style={{
        boxShadow: "0 20px 60px rgba(0,0,0,0.1), 0 0 0 1px rgba(200,105,43,0.18), 0 0 40px rgba(200,105,43,0.06)",
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-1.5 px-4 py-3 border-b"
        style={{ background: "#F5F0EB", borderColor: "#EAD8CB" }}
      >
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <div className="ml-4 flex gap-1">
          <span className="text-[11px] font-mono px-3 py-0.5 border-b-2 border-[#C8692B]" style={{ color: "#1C110A" }}>
            studio.ts
          </span>
          <span className="text-[11px] font-mono px-3 py-0.5" style={{ color: "#9C7A62" }}>app.tsx</span>
          <span className="text-[11px] font-mono px-3 py-0.5" style={{ color: "#9C7A62" }}>seo.ts</span>
        </div>
      </div>

      {/* Code body */}
      <div
        className="px-3 py-3 font-mono text-[12.5px]"
        style={{ background: "#FDFAF7", minHeight: `${totalLines * 28 + 24}px` }}
      >
        {visibleLines.map((line, i) => {
          const isCurrent = i === visibleLines.length - 1 && !isComplete;
          return (
            <div key={i} className="flex items-center" style={{ height: 28 }}>
              <span
                className="w-6 mr-4 text-right shrink-0 select-none text-[11px]"
                style={{ color: "rgba(28,17,10,0.22)" }}
              >
                {i + 1}
              </span>
              <span>
                <HighlightedLine text={line} />
                {isCurrent && <BlinkingCursor />}
              </span>
            </div>
          );
        })}

        {Array.from({ length: emptyRows }).map((_, i) => (
          <div key={`g${i}`} className="flex items-center" style={{ height: 28 }}>
            <span
              className="w-6 mr-4 text-right shrink-0 select-none text-[11px]"
              style={{ color: "rgba(28,17,10,0.1)" }}
            >
              {visibleLines.length + i + 1}
            </span>
          </div>
        ))}

        {isComplete && (
          <div className="flex items-center" style={{ height: 28 }}>
            <span className="w-6 mr-4 shrink-0" />
            <BlinkingCursor />
          </div>
        )}
      </div>

      {/* Status bar */}
      <div
        className="flex items-center justify-between px-4 py-1.5 border-t"
        style={{ background: "#EEE7E0", borderColor: "#EAD8CB" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono flex items-center gap-1" style={{ color: "#2A8282" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] inline-block" /> TypeScript
          </span>
          <span className="text-[10px] font-mono" style={{ color: "#9C7A62" }}>
            Ln {visibleLines.length}, Col {(visibleLines[visibleLines.length - 1]?.length ?? 0) + 1}
          </span>
        </div>
        <span className="text-[10px] font-mono" style={{ color: "#9C7A62" }}>UTF-8</span>
      </div>
    </motion.div>
  );
}
