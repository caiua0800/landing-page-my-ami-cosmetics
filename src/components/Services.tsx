"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export default function Services() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const services = [
    { ...t.services.botox, tag: "Injectables" },
    { ...t.services.lymph, tag: "Body" },
    { ...t.services.filler, tag: "Injectables" },
    { ...t.services.nose, tag: "Contouring" },
    { ...t.services.stretch, tag: "Skin" },
    { ...t.services.acne, tag: "Skin" },
    { ...t.services.chin, tag: "Contouring" },
    { ...t.services.skin, tag: "Facial" },
  ];

  return (
    <section id="services" className="bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header — split layout */}
        <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#C4857F] text-xs tracking-[0.4em] uppercase font-medium block mb-3"
            >
              {t.services.subtitle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#1C1814] text-5xl md:text-6xl font-light tracking-tight leading-tight"
            >
              {t.services.title}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#B8AFA8] text-sm max-w-xs leading-relaxed md:text-right"
          >
            Hover any treatment to learn more about what it involves.
          </motion.p>
        </div>

        {/* Desktop: two-column list with side panel */}
        <div className="hidden md:grid md:grid-cols-5 gap-0 min-h-[560px]">

          {/* List */}
          <div className="col-span-3 border-t border-black/8">
            {services.map((s, i) => (
              <TreatmentRow
                key={i}
                index={i}
                name={s.name}
                tag={s.tag}
                active={activeIndex === i}
                onEnter={() => setActiveIndex(i)}
                onLeave={() => setActiveIndex(null)}
                inView={inView}
              />
            ))}
          </div>

          {/* Detail panel */}
          <div className="col-span-2 pl-16 pt-4 sticky top-28 self-start">
            <AnimatePresence mode="wait">
              {activeIndex !== null ? (
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="text-[#C4857F] text-xs tracking-[0.3em] uppercase font-medium block mb-3">
                    {services[activeIndex].tag}
                  </span>
                  <h3 className="text-[#1C1814] text-3xl font-light leading-tight mb-5">
                    {services[activeIndex].name}
                  </h3>
                  <p className="text-[#7A6E68] text-sm leading-[1.9]">
                    {services[activeIndex].desc}
                  </p>
                  <div className="mt-8 w-8 h-px bg-[#C4857F]/50" />
                  <p className="text-[#B8AFA8] text-xs mt-4 tracking-wide">
                    0{activeIndex + 1} / 0{services.length}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col justify-center h-full"
                >
                  <div className="space-y-3">
                    <div className="w-24 h-px bg-[#EDE8E3]" />
                    <p className="text-[#D0C8C0] text-sm font-light tracking-wide">
                      Hover a treatment
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile: accordion */}
        <div className="md:hidden border-t border-black/8">
          {services.map((s, i) => (
            <MobileTreatment
              key={i}
              index={i}
              name={s.name}
              tag={s.tag}
              desc={s.desc}
              open={activeIndex === i}
              onToggle={() => setActiveIndex(activeIndex === i ? null : i)}
              inView={inView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function TreatmentRow({
  index,
  name,
  tag,
  active,
  onEnter,
  onLeave,
  inView,
}: {
  index: number;
  name: string;
  tag: string;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`group flex items-center justify-between py-5 border-b border-black/8 cursor-default transition-all duration-300 pr-4 ${
        active ? "pl-4 bg-[#FAF8F5]" : "pl-0"
      }`}
    >
      <div className="flex items-center gap-5">
        <span
          className={`text-xs font-mono tabular-nums transition-colors duration-300 w-6 shrink-0 ${
            active ? "text-[#C4857F]" : "text-[#D0C8C0]"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`text-xl font-light tracking-tight transition-colors duration-300 leading-tight ${
            active ? "text-[#1C1814]" : "text-[#4A3F3A]"
          }`}
        >
          {name}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={`text-xs tracking-widest uppercase transition-all duration-300 ${
            active ? "text-[#C4857F] opacity-100" : "text-[#D0C8C0] opacity-0 group-hover:opacity-100"
          }`}
        >
          {tag}
        </span>
        <motion.div
          animate={{ x: active ? 4 : 0 }}
          transition={{ duration: 0.2 }}
          className={`transition-colors duration-300 ${active ? "text-[#C4857F]" : "text-[#D0C8C0]"}`}
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}

function MobileTreatment({
  index,
  name,
  tag,
  desc,
  open,
  onToggle,
  inView,
}: {
  index: number;
  name: string;
  tag: string;
  desc: string;
  open: boolean;
  onToggle: () => void;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ delay: index * 0.05 }}
      className="border-b border-black/8"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-[#D0C8C0] w-5 shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-lg font-light text-[#1C1814]">{name}</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-[#C4857F] shrink-0"
        >
          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pl-9 pb-5">
              <span className="text-[#C4857F] text-xs tracking-widest uppercase block mb-2">{tag}</span>
              <p className="text-[#7A6E68] text-sm leading-relaxed">{desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
