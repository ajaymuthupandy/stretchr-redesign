"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { programs, WHATSAPP_URL } from "@/lib/data";

export default function ProgramExplorer() {
  const [selected, setSelected] = useState(0);
  const [location, setLocation] = useState<"studio" | "home">("studio");
  const reduceMotion = useReducedMotion();
  const program = programs[selected];
  const price = location === "studio" ? "IDR 310.000" : "IDR 370.000";
  const bookingText = `Hi, I want to book the 60-minute ${program.name} program as a ${location === "studio" ? "studio session" : "home service"}.`;
  const bookingUrl = `${WHATSAPP_URL.split("?")[0]}?text=${encodeURIComponent(bookingText)}`;

  return (
    <div className="program-explorer">
      <div className="program-tabs" role="tablist" aria-label="Stretch programs">
        {programs.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls="program-panel"
            className={selected === index ? "selected" : ""}
            onClick={() => setSelected(index)}
          >
            <span>{item.name}</span>
            <ArrowRight size={21} strokeWidth={1.5} />
          </button>
        ))}
      </div>
      <div className="program-visual">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={program.image}
            className="program-image-wrap"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Image
              src={program.image}
              alt={`${program.name} assisted stretching session`}
              fill
              sizes="(max-width: 800px) 100vw, 35vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          id="program-panel"
          role="tabpanel"
          key={program.name}
          className="program-detail"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <h3>{program.title}</h3>
          <p className="program-note">{program.note}</p>
          <p>{program.description}</p>
          <div className="session-choice" aria-label="Choose session location">
            <button type="button" aria-pressed={location === "studio"} onClick={() => setLocation("studio")}>
              Studio
            </button>
            <button type="button" aria-pressed={location === "home"} onClick={() => setLocation("home")}>
              Home service
            </button>
          </div>
          <div className="program-duration">
            <span>60 minutes</span>
            <motion.strong
              key={price}
              initial={reduceMotion ? false : { opacity: 0.25, scaleX: 0.85 }}
              animate={{ opacity: 1, scaleX: 1 }}
              style={{ transformOrigin: "right center" }}
            >
              {price}
            </motion.strong>
          </div>
          <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">
            Book this program <ArrowUpRight size={19} />
          </a>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
