"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { WHATSAPP_URL } from "@/lib/data";

const deckImages = [
  { src: "/images/programs.webp", alt: "One-to-one assisted stretching", className: "deck-card deck-back" },
  { src: "/images/stretch-session.webp", alt: "Outdoor stretching in Bali", className: "deck-card deck-middle" },
  { src: "/images/hero-studio.webp", alt: "Stretchr flagship studio session", className: "deck-card deck-front" },
];

export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const sceneRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -20]);

  const lineMotion = (delay: number) => ({
    initial: reduceMotion ? false : { y: "105%", opacity: 0.2 },
    animate: { y: "0%", opacity: 1 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section ref={sectionRef} id="home" className="hero frame" aria-labelledby="hero-title">
      <motion.div className="hero-content" style={reduceMotion ? undefined : { y: contentY }}>
        <h1 id="hero-title">
          <span className="hero-line"><motion.span {...lineMotion(0.06)}>Have you been</motion.span></span>
          <span className="hero-line"><motion.span {...lineMotion(0.16)}>stretched?</motion.span></span>
        </h1>
        <motion.div
          className="hero-programs"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
        >
          {[
            { name: "Full body", detail: "Everyday mobility" },
            { name: "Deep", detail: "Focused release" },
            { name: "Relaxation", detail: "Gentle recovery" },
          ].map((program) => (
            <motion.a
              href="#programs"
              key={program.name}
              variants={{
                hidden: { opacity: 0.2, scaleY: 0.75 },
                show: { opacity: 1, scaleY: 1, transition: { duration: 0.45 } },
              }}
            >
              <span>{program.name}</span>
              <small>{program.detail}</small>
              <ArrowUpRight size={20} strokeWidth={1.5} />
            </motion.a>
          ))}
        </motion.div>
        <motion.div
          className="hero-bottom"
          initial={reduceMotion ? false : { opacity: 0.2, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p>Personalised assisted stretching in Bali, at our studio or yours.</p>
          <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Book your stretch <ArrowUpRight size={19} />
          </a>
        </motion.div>
      </motion.div>
      <div className="hero-3d-scene">
        <motion.div className="scene-scroll" style={reduceMotion ? undefined : { rotateY: sceneRotate }}>
          <motion.div
            className="hero-deck"
            initial={reduceMotion ? false : { opacity: 0.2, scale: 0.88, rotateY: -24 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, rotateY: [-10, 9, -10], rotateX: [4, -3, 4] }}
            transition={reduceMotion ? { duration: 0 } : {
              opacity: { duration: 0.45 },
              scale: { duration: 0.55 },
              rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            {deckImages.map((image, index) => (
              <div className={image.className} key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === deckImages.length - 1}
                  sizes="(max-width: 800px) 200vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
