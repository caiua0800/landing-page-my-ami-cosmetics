"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const reasons = [
  {
    key: "r1" as const,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    key: "r2" as const,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    key: "r3" as const,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    key: "r4" as const,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why" className="bg-white py-32 px-6">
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
              {t.why.subtitle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#1C1814] text-5xl md:text-6xl font-light tracking-tight"
            >
              {t.why.title}
            </motion.h2>
          </div>
        </div>

        {/* Reasons — alternating large layout */}
        <div className="space-y-0">
          {reasons.map((r, i) => (
            <ReasonRow
              key={r.key}
              icon={r.icon}
              title={t.why[r.key].title}
              desc={t.why[r.key].desc}
              index={i}
              reversed={i % 2 !== 0}
            />
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 grid grid-cols-3 border border-black/8 rounded-2xl overflow-hidden"
        >
          {[
            { num: "500+", label: "Happy Clients" },
            { num: "8+", label: "Treatments" },
            { num: "100%", label: "Personalised" },
          ].map((stat, i) => (
            <div
              key={i}
              className={`py-10 text-center ${i < 2 ? "border-r border-black/8" : ""}`}
            >
              <p className="text-4xl font-light text-[#1C1814] mb-1">{stat.num}</p>
              <p className="text-[#B8AFA8] text-xs tracking-widest uppercase">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ReasonRow({
  icon,
  title,
  desc,
  index,
  reversed,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  index: number;
  reversed: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group flex flex-col md:flex-row items-start md:items-center gap-8 py-10 border-b border-black/8 ${
        reversed ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Number */}
      <span className="text-[7rem] md:text-[9rem] font-light text-[#F0EAE5] leading-none tabular-nums select-none shrink-0 transition-colors duration-500 group-hover:text-[#EDD9D6]">
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Content */}
      <div className={`flex flex-col gap-3 flex-1 ${reversed ? "md:items-end md:text-right" : ""}`}>
        <div className="flex items-center gap-3 text-[#C4857F]">
          {!reversed && icon}
          <h3 className="text-[#1C1814] text-2xl md:text-3xl font-light leading-tight">{title}</h3>
          {reversed && icon}
        </div>
        <p className="text-[#7A6E68] text-sm leading-[1.9] max-w-md">{desc}</p>
      </div>
    </motion.div>
  );
}
