"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  className?: string;
  delay?: number;
};

export function DrawRule({ className = "", delay = 0 }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={`h-px w-full bg-ink/30 ${className}`} aria-hidden="true" />;

  return (
    <motion.div
      className={`h-px w-full origin-left bg-ink/30 ${className}`}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
