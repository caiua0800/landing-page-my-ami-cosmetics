"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "./LanguageContext";
import BeforeAfterSlider from "./BeforeAfterSlider";

type CaseKey = "nose" | "slimming" | "chin" | "acne";

const cases: { labelKey: CaseKey; before: string; after: string }[] = [
  {
    labelKey: "nose",
    before: "/images/nose-things/antes_mulher_1.png",
    after: "/images/nose-things/depois_mulher_1.png",
  },
  {
    labelKey: "slimming",
    before: "/images/emagreciemnto/antes-mulher-1.png.png",
    after: "/images/emagreciemnto/depois-mulher-1.png.png",
  },
  {
    labelKey: "slimming",
    before: "/images/emagreciemnto/antes-mulher-2.png",
    after: "/images/emagreciemnto/depois-mulher-2.png.png",
  },
  {
    labelKey: "chin",
    before: "/images/reducao-papada/antes-mulher-1.png",
    after: "/images/reducao-papada/depois-mulher-1.png",
  },
];

export default function Results() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="results" className="bg-[#F3EEE9] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[#C4857F] text-xs tracking-[0.4em] uppercase font-medium block mb-3"
            >
              {t.results.subtitle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#1C1814] text-5xl md:text-6xl font-light tracking-tight"
            >
              {t.results.title}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-[#B8AFA8] text-sm max-w-xs leading-relaxed md:text-right"
          >
            Drag the slider to reveal each transformation.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cases.map((c, i) => (
            <ResultCard
              key={i}
              index={i}
              before={c.before}
              after={c.after}
              label={t.results[c.labelKey]}
              beforeLabel={t.results.before}
              afterLabel={t.results.after}
              dragLabel={t.results.drag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultCard({
  before,
  after,
  label,
  beforeLabel,
  afterLabel,
  dragLabel,
  index,
}: {
  before: string;
  after: string;
  label: string;
  beforeLabel: string;
  afterLabel: string;
  dragLabel: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="flex flex-col gap-3"
    >
      <BeforeAfterSlider
        before={before}
        after={after}
        beforeAlt={`${label} - Before`}
        afterAlt={`${label} - After`}
        beforeLabel={beforeLabel}
        afterLabel={afterLabel}
        dragLabel={dragLabel}
      />
      <p className="text-[#7A6E68] text-xs text-center tracking-[0.2em] font-medium uppercase">
        {label}
      </p>
    </motion.div>
  );
}
