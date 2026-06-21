"use client";
import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export function useCountUp(value: string) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });

  const numMatch = value.match(/^(\d+)(.*)$/);
  const target = numMatch ? parseInt(numMatch[1]) : 0;
  const suffix = numMatch ? numMatch[2] : value;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) { setCount(0); return; }
    if (target === 0) return;
    const steps = 40;
    const interval = 1400 / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setCount(Math.round(eased * target));
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target]);

  return { ref, inView, count, suffix, target };
}
