"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

export function Sticker({
  children,
  className = "",
  sound,
}: {
  children: ReactNode;
  className?: string;
  sound?: string;
}) {
  const reduce = useReducedMotion();
  const [pop, setPop] = useState(false);

  return (
    <motion.span
      className={`relative inline-flex ${className}`}
      whileHover={reduce ? undefined : { rotate: -4, scale: 1.06, y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      onClick={() => {
        if (!sound) return;
        setPop(true);
        window.setTimeout(() => setPop(false), 600);
      }}
    >
      {children}
      {pop && sound ? <span className="sfx" aria-hidden="true">{sound}</span> : null}
    </motion.span>
  );
}
