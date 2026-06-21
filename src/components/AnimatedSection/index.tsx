"use client";

import { motion, useSpring, type Variants } from "framer-motion";
import { ReactNode } from "react";
import { useCountUp } from "./Logic/useCountUp";

const EASE_OUT_QUART = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_OUT_EXPO  = [0.16, 1, 0.3, 1] as const;

const VARIANTS: Record<string, Variants> = {
  fadeUp:      { hidden: { opacity: 0, y: 32 },                                          visible: { opacity: 1, y: 0,               transition: { duration: 0.65, ease: EASE_OUT_QUART } } },
  slideLeft:   { hidden: { opacity: 0, x: -48 },                                         visible: { opacity: 1, x: 0,               transition: { duration: 0.7,  ease: EASE_OUT_EXPO  } } },
  slideRight:  { hidden: { opacity: 0, x: 48 },                                          visible: { opacity: 1, x: 0,               transition: { duration: 0.7,  ease: EASE_OUT_EXPO  } } },
  scaleIn:     { hidden: { opacity: 0, scale: 0.88 },                                    visible: { opacity: 1, scale: 1,           transition: { duration: 0.6,  ease: EASE_OUT_QUART } } },
  flipUp:      { hidden: { opacity: 0, rotateX: 30, y: 24, transformPerspective: 900 }, visible: { opacity: 1, rotateX: 0, y: 0,   transition: { duration: 0.65, ease: EASE_OUT_EXPO  } } },
  blurIn:      { hidden: { opacity: 0, filter: "blur(10px)" },                           visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.75, ease: EASE_OUT_QUART } } },
  rotateIn:    { hidden: { opacity: 0, y: 24, rotate: 4 },                               visible: { opacity: 1, y: 0, rotate: 0,    transition: { duration: 0.6,  ease: EASE_OUT_EXPO  } } },
  stagger:     { hidden: {}, visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } } },
  staggerSlow: { hidden: {}, visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1  } } },
};

type AnimType = keyof Pick<typeof VARIANTS, "fadeUp" | "slideLeft" | "slideRight" | "scaleIn" | "flipUp" | "blurIn" | "rotateIn">;
type Props    = { children: ReactNode; className?: string };

// ─── Hero entrance (animate on mount) ────────────────────────────────────────
export function FadeUp({ children, delay = 0, className = "" }: Props & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_OUT_QUART, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideDown({ children, delay = 0, className = "" }: Props & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE_OUT_QUART, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BlurReveal({ children, delay = 0, className = "" }: Props & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(12px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: EASE_OUT_QUART, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ClipReveal({ children, delay = 0, className = "" }: Props & { delay?: number }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─── Scroll-triggered single elements ────────────────────────────────────────
export function ScrollReveal({ children, animation = "fadeUp", className = "" }: Props & { animation?: AnimType }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-50px" }}
      variants={VARIANTS[animation]}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const ScrollFadeUp = ({ children, className = "" }: Props) => (
  <ScrollReveal animation="fadeUp" className={className}>{children}</ScrollReveal>
);

// ─── Scroll-triggered stagger container ──────────────────────────────────────
export function ScrollStagger({ children, className = "", slow = false }: Props & { slow?: boolean }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-50px" }}
      variants={slow ? VARIANTS.staggerSlow : VARIANTS.stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", animation = "fadeUp" }: Props & { animation?: AnimType }) {
  return (
    <motion.div variants={VARIANTS[animation]} className={className}>
      {children}
    </motion.div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────
export function CountUp({ value, label }: { value: string; label: string }) {
  const { ref, inView, count, suffix, target } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <motion.div
        className="relative inline-block"
        initial={{ opacity: 0, scale: 0.4, y: 30 }}
        animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      >
        <span className="text-5xl md:text-6xl font-black text-[#C8692B] tabular-nums">
          {target === 0 ? value : `${count}${suffix}`}
        </span>
        {inView && (
          <motion.span
            className="absolute -bottom-1 left-0 h-0.75 rounded-full bg-linear-to-r from-[#C8692B] via-[#D4855A] to-[#2A8282]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE_OUT_EXPO }}
          />
        )}
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="text-sm text-[#7A5C4A] mt-4 font-medium"
      >
        {label}
      </motion.p>
    </div>
  );
}

// ─── Split heading — each word slides up separately ───────────────────────────
export function SplitWords({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.28em] last:mr-0 pb-[0.22em] mb-[-0.22em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay: delay + i * 0.08 }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// ─── NEW: SplitChars — per-character 3D flip reveal on scroll ────────────────
export function SplitChars({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, i) =>
        char === " " ? (
          <span key={i}>&nbsp;</span>
        ) : (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] mb-[-0.12em]">
            <motion.span
              className="inline-block"
              initial={{ y: "120%", rotateX: -70, opacity: 0 }}
              whileInView={{ y: "0%", rotateX: 0, opacity: 1 }}
              viewport={{ once: false, margin: "-20px" }}
              transition={{
                duration: 0.48,
                ease: EASE_OUT_EXPO,
                delay: delay + i * 0.028,
              }}
              style={{ transformPerspective: 500 }}
            >
              {char}
            </motion.span>
          </span>
        )
      )}
    </span>
  );
}

// ─── NEW: ScrollClip — cinematic clipPath curtain reveal ─────────────────────
export function ScrollClip({
  children,
  from = "bottom",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  from?: "left" | "right" | "bottom" | "top";
  delay?: number;
  className?: string;
}) {
  const clips: Record<string, [string, string]> = {
    left:   ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
    right:  ["inset(0 0 0 100%)", "inset(0 0 0 0%)"],
    bottom: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"],
    top:    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
  };
  const [init, anim] = clips[from];
  return (
    <motion.div
      initial={{ clipPath: init }}
      whileInView={{ clipPath: anim }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── NEW: TiltCard — 3D spring tilt + glow on hover ─────────────────────────
export function TiltCard({
  children,
  className = "",
  intensity = 10,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const rotX = useSpring(0, { stiffness: 220, damping: 22 });
  const rotY = useSpring(0, { stiffness: 220, damping: 22 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    rotY.set(((e.clientX - r.left) / r.width  - 0.5) *  intensity);
    rotX.set(((e.clientY - r.top)  / r.height - 0.5) * -intensity);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => { rotX.set(0); rotY.set(0); }}
      whileHover={{ filter: "drop-shadow(0 16px 32px rgba(200,105,43,0.28))" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── LineReveal — animated underline that draws itself on scroll ─────────
export function LineReveal({ className = "", delay = 0, color = "#C8692B" }: { className?: string; delay?: number; color?: string }) {
  return (
    <motion.span
      className={`block h-0.5 rounded-full ${className}`}
      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay }}
    />
  );
}
