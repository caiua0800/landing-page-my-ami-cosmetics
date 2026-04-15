"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const hours = [
  { dayKey: "mon" as const, time: "10:30 – 18:30" },
  { dayKey: "tue" as const, time: "12:00 – 19:30" },
  { dayKey: "wed" as const, time: "10:30 – 18:30" },
  { dayKey: "thu" as const, time: "11:00 – 18:30" },
  { dayKey: "fri" as const, time: null },
  { dayKey: "sat" as const, time: "11:30 – 16:30" },
  { dayKey: "sun" as const, time: null },
];

export default function Contact() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const services = [
    t.services.botox.name, t.services.lymph.name, t.services.filler.name,
    t.services.nose.name, t.services.stretch.name, t.services.acne.name,
    t.services.chin.name, t.services.skin.name,
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1400);
  };

  return (
    <section id="contact" className="bg-[#F3EEE9] py-32 px-6">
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
              {t.contact.subtitle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#1C1814] text-5xl md:text-6xl font-light tracking-tight"
            >
              {t.contact.title}
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-3xl p-8 shadow-sm"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#C4857F]/10 flex items-center justify-center mb-6">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-[#C4857F]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-[#1C1814] text-xl font-light">{t.contact.success}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <LightInput label={t.contact.name} value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                  <LightInput label={t.contact.email} type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                </div>
                <LightInput label={t.contact.phone} type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#B8AFA8] text-xs tracking-wide uppercase">{t.contact.service}</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="bg-[#FAF8F5] border border-black/8 rounded-xl px-4 py-3.5 text-[#1C1814] text-sm focus:outline-none focus:border-[#C4857F]/50 transition-colors appearance-none"
                  >
                    <option value="">—</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#B8AFA8] text-xs tracking-wide uppercase">{t.contact.message}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="bg-[#FAF8F5] border border-black/8 rounded-xl px-4 py-3.5 text-[#1C1814] text-sm focus:outline-none focus:border-[#C4857F]/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1C1814] hover:bg-[#C4857F] disabled:opacity-60 text-white font-semibold tracking-wider uppercase text-sm py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#C4857F]/20"
                >
                  {loading ? t.contact.sending : t.contact.send}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact details */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="text-[#C4857F] mt-0.5 shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#B8AFA8] text-xs uppercase tracking-widest mb-1">Phone / WhatsApp</p>
                  <a href="tel:+447394176736" className="text-[#1C1814] hover:text-[#C4857F] transition-colors font-medium text-sm">
                    +44 7394 176736
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4 mt-5 pt-5 border-t border-black/5">
                <div className="text-[#C4857F] mt-0.5 shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#B8AFA8] text-xs uppercase tracking-widest mb-1">{t.contact.address}</p>
                  <address className="not-italic text-[#1C1814] text-sm leading-relaxed font-medium">
                    350 Battersea Park Rd<br />
                    Battersea Park, London SW11 3BY
                  </address>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <p className="text-[#B8AFA8] text-xs uppercase tracking-widest mb-4">
                {t.contact.hours}
              </p>
              <div className="space-y-2">
                {hours.map((h) => (
                  <div key={h.dayKey} className="flex justify-between items-center">
                    <span className="text-[#7A6E68] text-sm">{t.contact.days[h.dayKey]}</span>
                    <span className={`text-sm font-medium ${h.time ? "text-[#1C1814]" : "text-[#D0C8C0]"}`}>
                      {h.time ?? t.contact.closed}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/447394176736"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366]/8 hover:bg-[#25D366]/15 border border-[#25D366]/20 text-[#1a9e4e] font-semibold tracking-wider uppercase text-sm py-4 rounded-2xl transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LightInput({
  label, type = "text", value, onChange, required,
}: {
  label: string; type?: string; value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[#B8AFA8] text-xs tracking-wide uppercase">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="bg-[#FAF8F5] border border-black/8 rounded-xl px-4 py-3.5 text-[#1C1814] text-sm focus:outline-none focus:border-[#C4857F]/50 transition-colors"
      />
    </div>
  );
}
