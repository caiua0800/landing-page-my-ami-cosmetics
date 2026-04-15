"use client";

import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "es" | "pt";

export const translations = {
  en: {
    nav: {
      services: "Services",
      results: "Results",
      about: "About Us",
      contact: "Contact",
      book: "Book Now",
    },
    hero: {
      tagline: "LUXURY AESTHETICS IN LONDON",
      headline1: "Reveal Your",
      headline2: "Most Radiant",
      headline3: "Self",
      sub: "Premium aesthetic treatments tailored to enhance your natural beauty. Located in the heart of Battersea, London.",
      cta: "Book a Consultation",
      cta2: "Explore Treatments",
    },
    services: {
      title: "Our Treatments",
      subtitle: "Clinically proven, artfully delivered",
      botox: {
        name: "Botox Injections",
        desc: "Smooth expression lines and restore a youthful, refreshed appearance with our precision-guided botulinum toxin treatments.",
      },
      lymph: {
        name: "Lymphatic Drainage",
        desc: "Advanced manual lymphatic drainage therapy designed to stimulate metabolism, reduce fluid retention, and sculpt your silhouette.",
      },
      filler: {
        name: "Hyaluronic Acid Fillers",
        desc: "Restore lost volume and define facial contours with biocompatible hyaluronic acid fillers for natural, lasting results.",
      },
      nose: {
        name: "Non-Surgical Rhinoplasty",
        desc: "Refine and reshape your nose without surgery. Our expert injectors subtly lift, straighten, and balance facial harmony.",
      },
      stretch: {
        name: "Stretch Mark Reduction",
        desc: "Minimise the appearance of stretch marks with our combination of microneedling and collagen-boosting technologies.",
      },
      acne: {
        name: "Acne Scar Treatment",
        desc: "Advanced skin resurfacing treatments to visibly clear acne, reduce scarring, and restore a smooth, even skin tone.",
      },
      chin: {
        name: "Double Chin Reduction",
        desc: "Non-invasive fat-dissolving injections that contour the jawline and eliminate stubborn submental fat for a defined profile.",
      },
      skin: {
        name: "Skin Rejuvenation",
        desc: "Customised facial treatments combining cutting-edge technologies for deep hydration, brightening, and anti-ageing benefits.",
      },
    },
    results: {
      title: "Real Results",
      subtitle: "Transformations that speak for themselves",
      acne: "Acne & Scar Clearance",
      slimming: "Body Slimming",
      nose: "Nose Contouring",
      chin: "Chin Reduction",
      before: "Before",
      after: "After",
      drag: "Drag to Compare",
    },
    why: {
      title: "Why Choose MyAmi?",
      subtitle: "Excellence in every treatment",
      r1: { title: "Certified Specialists", desc: "All treatments performed by qualified aesthetic practitioners with years of clinical experience." },
      r2: { title: "Premium Products", desc: "We use only CE-marked, clinically proven products from leading global aesthetic brands." },
      r3: { title: "Personalised Care", desc: "Every treatment plan is bespoke — designed around your unique anatomy and aesthetic goals." },
      r4: { title: "Discreet & Comfortable", desc: "A private, welcoming environment where you feel safe, heard, and beautifully cared for." },
    },
    contact: {
      title: "Book Your Visit",
      subtitle: "Start your transformation today",
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      service: "Treatment of Interest",
      message: "Message (optional)",
      send: "Request Appointment",
      sending: "Sending...",
      success: "Your request has been sent! We'll be in touch soon.",
      address: "Address",
      hours: "Opening Hours",
      days: {
        mon: "Monday",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday",
        sun: "Sunday",
      },
      closed: "Closed",
    },
    footer: {
      tagline: "Premium aesthetic treatments in the heart of London.",
      rights: "All rights reserved.",
      links: "Quick Links",
      follow: "Follow Us",
    },
  },
  es: {
    nav: {
      services: "Servicios",
      results: "Resultados",
      about: "Nosotros",
      contact: "Contacto",
      book: "Reservar",
    },
    hero: {
      tagline: "ESTÉTICA DE LUJO EN LONDRES",
      headline1: "Revela Tu",
      headline2: "Versión Más",
      headline3: "Radiante",
      sub: "Tratamientos estéticos premium adaptados para realzar tu belleza natural. Ubicados en el corazón de Battersea, Londres.",
      cta: "Reservar Consulta",
      cta2: "Ver Tratamientos",
    },
    services: {
      title: "Nuestros Tratamientos",
      subtitle: "Clínicamente probados, artísticamente aplicados",
      botox: { name: "Inyecciones de Bótox", desc: "Suaviza las líneas de expresión y recupera un aspecto juvenil con nuestros tratamientos de toxina botulínica de precisión." },
      lymph: { name: "Drenaje Linfático", desc: "Terapia de drenaje linfático manual avanzada para estimular el metabolismo, reducir la retención de líquidos y esculpir tu silueta." },
      filler: { name: "Rellenos de Ácido Hialurónico", desc: "Restaura el volumen perdido y define los contornos faciales con rellenos biocompatibles para resultados naturales y duraderos." },
      nose: { name: "Rinoplastia Sin Cirugía", desc: "Refina y remodela tu nariz sin cirugía. Nuestros expertos elevan, alinean y armonizan tu perfil facial." },
      stretch: { name: "Reducción de Estrías", desc: "Minimiza la aparición de estrías con nuestra combinación de microagujas y tecnologías estimuladoras de colágeno." },
      acne: { name: "Tratamiento para Acné", desc: "Tratamientos avanzados de resurfacing para aclarar el acné, reducir cicatrices y restaurar un tono de piel uniforme." },
      chin: { name: "Reducción de Papada", desc: "Inyecciones disolventes de grasa no invasivas que contornean la mandíbula y eliminan la grasa submentoniana resistente." },
      skin: { name: "Rejuvenecimiento Cutáneo", desc: "Tratamientos faciales personalizados con tecnologías de vanguardia para hidratación profunda, luminosidad y antienvejecimiento." },
    },
    results: {
      title: "Resultados Reales",
      subtitle: "Transformaciones que hablan por sí solas",
      acne: "Aclarado de Acné y Cicatrices",
      slimming: "Adelgazamiento Corporal",
      nose: "Contorno de Nariz",
      chin: "Reducción de Papada",
      before: "Antes",
      after: "Después",
      drag: "Arrastra para Comparar",
    },
    why: {
      title: "¿Por Qué Elegir MyAmi?",
      subtitle: "Excelencia en cada tratamiento",
      r1: { title: "Especialistas Certificados", desc: "Todos los tratamientos son realizados por profesionales estéticos cualificados con años de experiencia clínica." },
      r2: { title: "Productos Premium", desc: "Utilizamos únicamente productos con marcado CE y clínicamente probados de las principales marcas estéticas mundiales." },
      r3: { title: "Atención Personalizada", desc: "Cada plan de tratamiento es a medida, diseñado en torno a tu anatomía única y objetivos estéticos." },
      r4: { title: "Discreción y Confort", desc: "Un entorno privado y acogedor donde te sientes segura, escuchada y maravillosamente cuidada." },
    },
    contact: {
      title: "Reserva Tu Visita",
      subtitle: "Comienza tu transformación hoy",
      name: "Nombre Completo",
      email: "Correo Electrónico",
      phone: "Número de Teléfono",
      service: "Tratamiento de Interés",
      message: "Mensaje (opcional)",
      send: "Solicitar Cita",
      sending: "Enviando...",
      success: "¡Tu solicitud ha sido enviada! Nos pondremos en contacto pronto.",
      address: "Dirección",
      hours: "Horario de Apertura",
      days: { mon: "Lunes", tue: "Martes", wed: "Miércoles", thu: "Jueves", fri: "Viernes", sat: "Sábado", sun: "Domingo" },
      closed: "Cerrado",
    },
    footer: {
      tagline: "Tratamientos estéticos premium en el corazón de Londres.",
      rights: "Todos los derechos reservados.",
      links: "Accesos Rápidos",
      follow: "Síguenos",
    },
  },
  pt: {
    nav: {
      services: "Serviços",
      results: "Resultados",
      about: "Sobre Nós",
      contact: "Contato",
      book: "Agendar",
    },
    hero: {
      tagline: "ESTÉTICA DE LUXO EM LONDRES",
      headline1: "Revele Sua",
      headline2: "Versão Mais",
      headline3: "Radiante",
      sub: "Tratamentos estéticos premium moldados para realçar sua beleza natural. Localizada no coração de Battersea, Londres.",
      cta: "Agendar Consulta",
      cta2: "Ver Tratamentos",
    },
    services: {
      title: "Nossos Tratamentos",
      subtitle: "Clinicamente comprovados, aplicados com arte",
      botox: { name: "Aplicação de Botox", desc: "Suavize linhas de expressão e recupere um aspecto jovem e descansado com nossos tratamentos de toxina botulínica de precisão." },
      lymph: { name: "Drenagem Linfática", desc: "Terapia avançada de drenagem linfática manual para estimular o metabolismo, reduzir retenção de líquidos e esculpir sua silhueta." },
      filler: { name: "Ácido Hialurônico", desc: "Restaure o volume perdido e defina os contornos faciais com preenchedores biocompatíveis para resultados naturais e duradouros." },
      nose: { name: "Rinoplastia Não Cirúrgica", desc: "Refine e remodele seu nariz sem cirurgia. Nossos especialistas elevam, alinham e harmonizam seu perfil facial delicadamente." },
      stretch: { name: "Redução de Estrias", desc: "Minimize a aparência das estrias com nossa combinação de microagulhamento e tecnologias estimuladoras de colágeno." },
      acne: { name: "Tratamento para Acne", desc: "Tratamentos avançados de resurfacing para clarear a acne, reduzir cicatrizes e restaurar um tom de pele uniforme e suave." },
      chin: { name: "Redução de Papada", desc: "Injeções não invasivas de dissolução de gordura que definem o contorno da mandíbula e eliminam a gordura submentoniana." },
      skin: { name: "Rejuvenescimento da Pele", desc: "Tratamentos faciais personalizados com tecnologias de ponta para hidratação profunda, luminosidade e benefícios anti-aging." },
    },
    results: {
      title: "Resultados Reais",
      subtitle: "Transformações que falam por si mesmas",
      acne: "Acne e Cicatrizes",
      slimming: "Emagrecimento Corporal",
      nose: "Harmonização Nasal",
      chin: "Redução de Papada",
      before: "Antes",
      after: "Depois",
      drag: "Arraste para Comparar",
    },
    why: {
      title: "Por Que Escolher a MyAmi?",
      subtitle: "Excelência em cada tratamento",
      r1: { title: "Especialistas Certificadas", desc: "Todos os tratamentos são realizados por profissionais estéticos qualificados com anos de experiência clínica." },
      r2: { title: "Produtos Premium", desc: "Utilizamos apenas produtos com marcação CE e clinicamente comprovados das principais marcas estéticas globais." },
      r3: { title: "Atendimento Personalizado", desc: "Cada plano de tratamento é único — desenhado de acordo com sua anatomia e objetivos estéticos individuais." },
      r4: { title: "Discrição e Conforto", desc: "Um ambiente privado e acolhedor onde você se sente segura, ouvida e lindamente cuidada em cada visita." },
    },
    contact: {
      title: "Agende Sua Visita",
      subtitle: "Comece sua transformação hoje",
      name: "Nome Completo",
      email: "Endereço de E-mail",
      phone: "Número de Telefone",
      service: "Tratamento de Interesse",
      message: "Mensagem (opcional)",
      send: "Solicitar Agendamento",
      sending: "Enviando...",
      success: "Sua solicitação foi enviada! Entraremos em contato em breve.",
      address: "Endereço",
      hours: "Horário de Funcionamento",
      days: { mon: "Segunda-feira", tue: "Terça-feira", wed: "Quarta-feira", thu: "Quinta-feira", fri: "Sexta-feira", sat: "Sábado", sun: "Domingo" },
      closed: "Fechado",
    },
    footer: {
      tagline: "Tratamentos estéticos premium no coração de Londres.",
      rights: "Todos os direitos reservados.",
      links: "Links Rápidos",
      follow: "Siga-nos",
    },
  },
};

type Translations = typeof translations.en;

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang] as Translations;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
