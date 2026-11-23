"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/lib/data";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const change = (direction: number) =>
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);

  return (
    <div className="testimonial-slider">
      <div className="testimonial-image">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={testimonials[index]}
            className="testimonial-image-inner"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            drag={reduceMotion ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 45) change(info.offset.x < 0 ? 1 : -1);
            }}
            style={{ touchAction: "pan-y" }}
            aria-label="Swipe or drag to browse reviews"
          >
            <Image
              src={testimonials[index]}
              alt={`Stretchr customer review ${index + 1}`}
              fill
              draggable={false}
              sizes="(max-width: 800px) 88vw, 38vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="testimonial-controls">
        <button type="button" onClick={() => change(-1)} aria-label="Previous review">
          <ArrowLeft size={23} strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => change(1)} aria-label="Next review">
          <ArrowRight size={23} strokeWidth={1.5} />
        </button>
      </div>
      <div className="rating" aria-label="Average rating 4.99 out of 5">
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, star) => (
            <Star key={star} size={18} fill="currentColor" strokeWidth={1} />
          ))}
        </div>
        <strong>4.99</strong>
        <span>Average star rating</span>
      </div>
    </div>
  );
}
