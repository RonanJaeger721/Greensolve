"use client";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { motion } from "motion/react";
import type { ReactNode } from "react";
export default function ScrollReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        reduced ? { opacity: 1, y: 0 } : { opacity: [0.7, 1], y: [18, 0] }
      }
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
