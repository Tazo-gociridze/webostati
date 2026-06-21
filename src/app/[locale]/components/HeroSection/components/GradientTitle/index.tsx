"use client";

import { motion } from "framer-motion";

export function GradientDot() {
  return (
    <motion.span
      className="w-2 h-2 rounded-full bg-[#C8692B] shrink-0"
      animate={{ scale: [1, 1.6, 1], opacity: [1, 0.6, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function GradientHighlight({ text }: { text: string }) {
  return (
    <motion.span
      className="block mt-0.5"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span
        className="inline font-black"
        style={{
          backgroundImage: "linear-gradient(110deg, #C8692B 0%, #D4855A 40%, #2A8282 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {text}
      </motion.span>
    </motion.span>
  );
}
