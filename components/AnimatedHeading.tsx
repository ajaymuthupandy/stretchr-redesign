"use client";

import { motion, useReducedMotion } from "framer-motion";

type AnimatedHeadingProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export default function AnimatedHeading({ id, children, className }: AnimatedHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.h2
      id={id}
      className={className}
      initial={reduceMotion ? false : { opacity: 0.25, scaleX: 0.84, y: 14 }}
      whileInView={{ opacity: 1, scaleX: 1, y: 0 }}
      viewport={{ once: true, amount: 0.55 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "left center" }}
    >
      {children}
    </motion.h2>
  );
}
