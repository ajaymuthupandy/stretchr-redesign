"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import { studios, WHATSAPP_URL } from "@/lib/data";

export default function StudioTabs() {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();
  const studio = studios[selected];

  return (
    <div className="studio-layout">
      <div className="studio-image">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={studio.image}
            className="studio-image-inner"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={studio.image}
              alt={`Stretchr ${studio.name} studio`}
              fill
              sizes="(max-width: 800px) 300vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="studio-content">
        <div className="studio-tabs" role="tablist" aria-label="Studio locations">
          {studios.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={selected === index}
              className={selected === index ? "selected" : ""}
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={studio.name}
            className="studio-detail"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="studio-title">{studio.title}</p>
            <p>{studio.description}</p>
            <div className="studio-meta">
              <span>{studio.address}</span>
              <span>{studio.hours}</span>
            </div>
            <div className="studio-actions">
              <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Book a session <ArrowUpRight size={18} />
              </a>
              <a className="icon-link" href={studio.map} target="_blank" rel="noreferrer" aria-label={`View ${studio.name} on Google Maps`}>
                <MapPin size={21} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
