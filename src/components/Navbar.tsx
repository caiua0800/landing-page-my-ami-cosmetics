"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage, Language } from "./LanguageContext";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const langs: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "es", label: "ES" },
    { code: "pt", label: "PT" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF8F5]/95 backdrop-blur-md py-3 shadow-sm border-b border-black/5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <Image
                src="/images/my-ami-logo-sem-fundo.png"
                alt="MyAmi Aesthetics"
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="text-[#1C1814] font-semibold tracking-widest text-sm uppercase">
              MyAmi <span className="text-[#C4857F]">Aesthetics</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: t.nav.services, id: "services" },
              { label: t.nav.results, id: "results" },
              { label: t.nav.about, id: "why" },
              { label: t.nav.contact, id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-[#7A6E68] hover:text-[#1C1814] text-sm tracking-wider uppercase transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C4857F] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}

            {/* Language Switcher */}
            <div className="flex items-center gap-1 border border-black/10 rounded-full px-3 py-1.5">
              {langs.map((l, i) => (
                <span key={l.code} className="flex items-center">
                  <button
                    onClick={() => setLang(l.code)}
                    className={`text-xs tracking-widest font-medium transition-colors duration-200 px-1 ${
                      lang === l.code ? "text-[#C4857F]" : "text-black/30 hover:text-black/60"
                    }`}
                  >
                    {l.label}
                  </button>
                  {i < langs.length - 1 && <span className="text-black/15 text-xs">|</span>}
                </span>
              ))}
            </div>

            <button
              onClick={() => scrollTo("contact")}
              className="bg-[#1C1814] hover:bg-[#C4857F] text-white text-sm font-semibold tracking-wider uppercase px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#C4857F]/20"
            >
              {t.nav.book}
            </button>
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden text-[#1C1814] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <motion.span animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block h-px bg-[#1C1814]" />
              <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="block h-px bg-[#1C1814]" />
              <motion.span animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block h-px bg-[#1C1814]" />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#FAF8F5] flex flex-col items-center justify-center gap-8"
          >
            {[
              { label: t.nav.services, id: "services" },
              { label: t.nav.results, id: "results" },
              { label: t.nav.about, id: "why" },
              { label: t.nav.contact, id: "contact" },
            ].map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => scrollTo(item.id)}
                className="text-[#1C1814] text-3xl font-light tracking-widest uppercase hover:text-[#C4857F] transition-colors"
              >
                {item.label}
              </motion.button>
            ))}
            <div className="flex gap-4 mt-4">
              {langs.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`text-sm tracking-widest font-medium px-2 py-1 rounded border transition-colors ${
                    lang === l.code ? "border-[#C4857F] text-[#C4857F]" : "border-black/10 text-black/30"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => scrollTo("contact")}
              className="mt-2 bg-[#1C1814] text-white font-semibold tracking-wider uppercase px-8 py-3 rounded-full"
            >
              {t.nav.book}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
