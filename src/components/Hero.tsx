"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAF8F5]"
    >
      {/* Soft gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{ willChange: "transform" }}
          className="absolute top-[-15%] right-[-5%] w-[700px] h-[700px] rounded-full bg-[#C4857F]/10 blur-[120px]"
        />
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          style={{ willChange: "transform" }}
          className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#D4A8A4]/10 blur-[100px]"
        />
        <motion.div
          animate={isMobile ? {} : { scale: [1, 1.15, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ willChange: "transform" }}
          className="absolute top-[40%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#E8C9C0]/20 blur-[80px]"
        />
      </div>

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #1C1814 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-28">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 text-[#C4857F] text-xs tracking-[0.35em] uppercase font-medium mb-10 border border-[#C4857F]/25 bg-[#C4857F]/5 px-5 py-2 rounded-full">
            <span className="w-1 h-1 rounded-full bg-[#C4857F] animate-pulse" />
            {t.hero.tagline}
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#1C1814] text-[clamp(3.5rem,9vw,7.5rem)] font-light leading-[0.92] tracking-tight"
          >
            {t.hero.headline1}
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3.5rem,9vw,7.5rem)] font-light leading-[0.92] tracking-tight italic"
            style={{ color: "#C4857F" }}
          >
            {t.hero.headline2}
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-12">
          <motion.h1
            initial={{ y: 110, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#1C1814] text-[clamp(3.5rem,9vw,7.5rem)] font-light leading-[0.92] tracking-tight"
          >
            {t.hero.headline3}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[#7A6E68] text-lg max-w-xl mx-auto mb-12 leading-relaxed font-light"
        >
          {t.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("contact")}
            className="bg-[#1C1814] hover:bg-[#C4857F] text-white font-semibold tracking-wider uppercase text-sm px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#C4857F]/20"
          >
            {t.hero.cta}
          </button>
          <button
            onClick={() => scrollTo("services")}
            className="border border-black/15 hover:border-[#C4857F]/50 text-[#7A6E68] hover:text-[#1C1814] font-medium tracking-wider uppercase text-sm px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#C4857F]/5"
          >
            {t.hero.cta2}
          </button>
        </motion.div>

        {/* Floating badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-wrap justify-center gap-3 mt-16"
        >
          {["Botox", "Hyaluronic Acid", "Lymphatic Drainage", "Non-Surgical", "Skin Care"].map((tag) => (
            <span
              key={tag}
              className="text-xs text-[#B8AFA8] border border-black/8 px-4 py-1.5 rounded-full bg-white/60"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-[#C4857F]/40 to-transparent mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
