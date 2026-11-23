"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { benefits } from "@/lib/data";

export default function BenefitsList() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.ul
      className="benefits-list"
      initial={reduceMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ show: { transition: { staggerChildren: 0.055 } } }}
    >
      {benefits.map((benefit) => (
        <motion.li
          key={benefit}
          variants={{
            hidden: { opacity: 0.2, scaleX: 0.88, x: -12 },
            show: { opacity: 1, scaleX: 1, x: 0, transition: { duration: 0.45 } },
          }}
          style={{ transformOrigin: "left center" }}
        >
          <ArrowRight size={19} strokeWidth={1.4} />
          <span>{benefit}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}
