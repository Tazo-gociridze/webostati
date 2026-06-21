"use client";

import React, { useEffect, useRef, useState, useCallback, ReactNode } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
type Effect =
  | "fade" | "push" | "pushUp" | "wipeLeft" | "wipeTop"
  | "zoom" | "orbit" | "flip" | "gallery" | "drop";

type Dir = 1 | -1;
type Custom = { dir: Dir; effect: Effect };
type SlideState = { index: number; effect: Effect; dir: Dir };

// ─── Effect catalogue (PowerPoint-style) ─────────────────────────────────────
type EffectFn = (dir: Dir) => object;
type EffectDef = { initial: EffectFn; animate: EffectFn; exit: EffectFn };

const EXPO  = [0.16, 1, 0.3, 1]          as const;
const QUART = [0.25, 0.46, 0.45, 0.94]   as const;
const SLIDE = [0.76, 0, 0.24, 1]          as const;

const EFFECTS: Record<Effect, EffectDef> = {

  // 1. Fade — plain crossfade (PowerPoint "Fade")
  fade: {
    initial: ()  => ({ opacity: 0 }),
    animate: ()  => ({ opacity: 1,  transition: { duration: 0.55 } }),
    exit:    ()  => ({ opacity: 0,  transition: { duration: 0.4  } }),
  },

  // 2. Push — horizontal push, both slides move (PowerPoint "Push")
  push: {
    initial: (d) => ({ x: `${d > 0 ? 100 : -100}%` }),
    animate: ()  => ({ x: "0%",   transition: { duration: 0.75, ease: SLIDE } }),
    exit:    (d) => ({ x: `${d > 0 ? -100 : 100}%`, transition: { duration: 0.7, ease: SLIDE } }),
  },

  // 3. PushUp — vertical push (PowerPoint "Push" vertical)
  pushUp: {
    initial: (d) => ({ y: `${d > 0 ? 100 : -100}%` }),
    animate: ()  => ({ y: "0%",   transition: { duration: 0.75, ease: SLIDE } }),
    exit:    (d) => ({ y: `${d > 0 ? -100 : 100}%`, transition: { duration: 0.7, ease: SLIDE } }),
  },

  // 4. Wipe Left — clipPath curtain, new slide reveals from left (PowerPoint "Wipe")
  wipeLeft: {
    initial: (d) => ({ clipPath: d > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }),
    animate: ()  => ({ clipPath: "inset(0 0% 0 0%)", transition: { duration: 0.82, ease: SLIDE } }),
    exit:    ()  => ({ opacity: 1,  transition: { duration: 0.82 } }), // stays visible while wiped over
  },

  // 5. Wipe Top — clipPath curtain from top (PowerPoint "Wipe" vertical)
  wipeTop: {
    initial: (d) => ({ clipPath: d > 0 ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)" }),
    animate: ()  => ({ clipPath: "inset(0% 0 0% 0)", transition: { duration: 0.82, ease: SLIDE } }),
    exit:    ()  => ({ opacity: 1,  transition: { duration: 0.82 } }),
  },

  // 6. Zoom — current blurs out while next zooms in (PowerPoint "Zoom")
  zoom: {
    initial: (d) => ({ opacity: 0, scale: d > 0 ? 1.18 : 0.82 }),
    animate: ()  => ({ opacity: 1, scale: 1, transition: { duration: 0.7, ease: EXPO } }),
    exit:    (d) => ({ opacity: 0, scale: d > 0 ? 0.82 : 1.18, filter: "blur(6px)", transition: { duration: 0.5, ease: QUART } }),
  },

  // 7. Orbit — current shrinks & sweeps away, next orbits in (PowerPoint "Orbit")
  orbit: {
    initial: (d) => ({ opacity: 0, scale: 0.28, x: `${d > 0 ? 55 : -55}%`, rotate: d > 0 ? 14 : -14 }),
    animate: ()  => ({ opacity: 1, scale: 1, x: "0%", rotate: 0, transition: { duration: 0.8, ease: EXPO } }),
    exit:    (d) => ({ opacity: 0, scale: 0.28, x: `${d > 0 ? -55 : 55}%`, rotate: d > 0 ? -14 : 14, transition: { duration: 0.55, ease: QUART } }),
  },

  // 8. Flip — 3D card flip on Y axis (PowerPoint "Flip")
  flip: {
    initial: (d) => ({ rotateY: d > 0 ? 90 : -90, opacity: 0 }),
    animate: ()  => ({ rotateY: 0, opacity: 1, transition: { duration: 0.38, delay: 0.28, ease: QUART } }),
    exit:    (d) => ({ rotateY: d > 0 ? -90 : 90, opacity: 0, transition: { duration: 0.32, ease: QUART } }),
  },

  // 9. Gallery — perspective slide in with 3D tilt (PowerPoint "Gallery")
  gallery: {
    initial: (d) => ({ x: `${d > 0 ? 80 : -80}%`, rotateY: d > 0 ? -22 : 22, scale: 0.8, opacity: 0 }),
    animate: ()  => ({ x: "0%", rotateY: 0, scale: 1, opacity: 1, transition: { duration: 0.78, ease: EXPO } }),
    exit:    (d) => ({ x: `${d > 0 ? -80 : 80}%`, rotateY: d > 0 ? 22 : -22, scale: 0.8, opacity: 0, transition: { duration: 0.6, ease: QUART } }),
  },

  // 10. Drop — new slide falls from above, old dissolves (PowerPoint "Fall Over")
  drop: {
    initial: (d) => ({ y: `${d > 0 ? -100 : 100}%`, opacity: 0.6 }),
    animate: ()  => ({ y: "0%", opacity: 1, transition: { duration: 0.75, ease: EXPO } }),
    exit:    ()  => ({ opacity: 0, scale: 0.95, transition: { duration: 0.35, ease: QUART } }),
  },
};

const ALL_EFFECTS = Object.keys(EFFECTS) as Effect[];
function randomEffect(): Effect {
  return ALL_EFFECTS[Math.floor(Math.random() * ALL_EFFECTS.length)];
}

// ─── Framer Motion variants ────────────────────────────────────────────────────
const slideVariants: Variants = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initial: (c: any) => EFFECTS[c.effect as Effect].initial(c.dir) as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  animate: (c: any) => EFFECTS[c.effect as Effect].animate(c.dir) as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  exit:    (c: any) => EFFECTS[c.effect as Effect].exit(c.dir)    as any,
};

// ─── Component ────────────────────────────────────────────────────────────────
// Short debounce prevents rapid-fire from a single scroll gesture
// but allows interrupting an in-progress animation
const DEBOUNCE_MS = 250;

export default function SliderLayout({ children }: { children: ReactNode }) {
  const slides   = React.Children.toArray(children);
  const total    = slides.length;
  const lastNav  = useRef(0);
  const touchX   = useRef(0);
  const [desktop, setDesktop] = useState(false);
  const [state,   setState]   = useState<SlideState>({ index: 0, effect: "fade", dir: 1 });

  const navigate = useCallback((delta: number) => {
    const now = Date.now();
    if (now - lastNav.current < DEBOUNCE_MS) return;
    lastNav.current = now;
    setState(prev => {
      const next = prev.index + delta;
      if (next < 0 || next >= total) return prev;
      return { index: next, dir: delta > 0 ? 1 : -1, effect: randomEffect() };
    });
  }, [total]);

  const goTo = useCallback((n: number) => {
    if (n < 0 || n >= total) return;
    const now = Date.now();
    if (now - lastNav.current < DEBOUNCE_MS) return;
    lastNav.current = now;
    setState(prev => ({
      index:  n,
      dir:    n > prev.index ? 1 : -1,
      effect: randomEffect(),
    }));
  }, [total]);

  // Detect desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setDesktop(mq.matches);
    const h = (e: MediaQueryListEvent) => setDesktop(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  // Bind events only on desktop
  useEffect(() => {
    if (!desktop) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 15) return;
      e.deltaY > 0 ? navigate(1) : navigate(-1);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") navigate(1);
      if (e.key === "ArrowLeft"  || e.key === "ArrowUp")   navigate(-1);
    };
    const onTouchStart = (e: TouchEvent) => { touchX.current = e.touches[0].clientX; };
    const onTouchEnd   = (e: TouchEvent) => {
      const dx = touchX.current - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 60) dx > 0 ? navigate(1) : navigate(-1);
    };
    window.addEventListener("wheel",      onWheel,      { passive: false });
    window.addEventListener("keydown",    onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend",   onTouchEnd,   { passive: true });
    return () => {
      window.removeEventListener("wheel",      onWheel);
      window.removeEventListener("keydown",    onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend",   onTouchEnd);
    };
  }, [desktop, navigate]);

  // ── Mobile / tablet ──────────────────────────────────────────────────────────
  if (!desktop) return <main>{children}</main>;

  // ── Desktop slider ───────────────────────────────────────────────────────────
  const custom: Custom = { dir: state.dir, effect: state.effect };

  return (
    <div
      className="h-screen overflow-hidden relative"
      style={{ perspective: "1200px" }}
    >
      <AnimatePresence mode="sync" custom={custom}>
        <motion.div
          key={state.index}
          custom={custom}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0"
        >
          {slides[state.index]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation dots */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-50">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === state.index
                ? "w-7 h-2 bg-[#C8692B]"
                : "w-2 h-2 bg-[#C8692B]/30 hover:bg-[#C8692B]/55"
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="fixed bottom-7 right-8 z-50 font-mono text-[11px] text-[#9C7A62] tracking-widest select-none pointer-events-none">
        {String(state.index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </div>
  );
}
