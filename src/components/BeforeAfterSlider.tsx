"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";

interface Props {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  dragLabel: string;
}

export default function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  dragLabel,
}: Props) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getPercent = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return 50;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    return Math.max(2, Math.min(98, p));
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(true);
    setHinted(true);
  };

  const onTouchStart = () => {
    setDragging(true);
    setHinted(true);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragging) return;
      setPos(getPercent(e.clientX));
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging) return;
      setPos(getPercent(e.touches[0].clientX));
    };
    const onUp = () => setDragging(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [dragging, getPercent]);

  // Auto-hint animation on mount
  useEffect(() => {
    const t1 = setTimeout(() => setPos(32), 1100);
    const t2 = setTimeout(() => setPos(68), 2000);
    const t3 = setTimeout(() => setPos(50), 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden select-none cursor-col-resize"
      style={{ touchAction: "none" }}
    >
      {/* After */}
      <div className="absolute inset-0">
        <Image src={after} alt={afterAlt} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 25vw" />
      </div>

      {/* Before clipped */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 25vw" />
      </div>

      {/* Line */}
      <div className="absolute top-0 bottom-0 w-px bg-white/90 z-10" style={{ left: `${pos}%` }} />

      {/* Handle */}
      <div
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
        style={{ left: `${pos}%` }}
      >
        <div className={`w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center transition-transform duration-150 ${dragging ? "scale-110" : "scale-100"}`}>
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#7A6E68]">
            <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 z-10 bg-black/40 backdrop-blur-sm text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 z-10 bg-[#C4857F]/80 backdrop-blur-sm text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
        {afterLabel}
      </span>

      {/* Drag hint */}
      {!hinted && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
          <span className="bg-black/30 backdrop-blur-sm text-white/80 text-[10px] px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
              <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {dragLabel}
          </span>
        </div>
      )}
    </div>
  );
}
