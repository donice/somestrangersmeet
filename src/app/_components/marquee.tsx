"use client";

import { motion } from "framer-motion";

const MESSAGE = "Jurassic on the 11th Dec, at Tarkwa bay";
const COPY_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

function MarqueeGroup() {
  return (
    <div className="flex shrink-0">
      {COPY_KEYS.map((key) => (
        <span
          key={key}
          className="mx-8 font-space-mono whitespace-nowrap text-sm font-medium tracking-wide text-black"
        >
          {MESSAGE}
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="overflow-hidden bg-teal-200 py-2 text-black">
      <span className="sr-only">{MESSAGE}</span>
      <div className="relative flex w-max">
        <motion.div
          className="flex"
          initial={{ x: "0%" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          <MarqueeGroup />
          <MarqueeGroup />
        </motion.div>
      </div>
    </div>
  );
}
