"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function TransformationSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, position)));
  };

  return (
    <section className="relative z-10 py-32 px-6 bg-surface/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-6xl text-gold-gradient mb-6 italic">See the Transformation</h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            Slide to see how we transform ordinary rooms into luxury interior masterpieces.
          </p>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          className="relative aspect-video md:aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl border border-primary/20 cursor-col-resize group"
          data-aos="zoom-in"
        >
          {/* After (The result) */}
          <div className="absolute inset-0">
            <Image
              src="/after.png"
              alt="After Transformation"
              fill
              className="object-cover"
            />
          </div>

          {/* Before (The starting point) */}
          <div 
            className="absolute inset-0 z-10 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="absolute inset-0 w-[100vw] h-full"> {/* Oversized width to prevent image squish */}
               <Image
                src="/before.png"
                alt="Before Transformation"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 z-20 w-1 bg-primary/50 cursor-col-resize"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-2xl">
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-primary rounded-full animate-pulse" />
                <div className="w-1 h-4 bg-primary rounded-full animate-pulse delay-75" />
              </div>
            </div>
            {/* Label hints */}
            <div className="absolute top-8 right-4 px-3 py-1 bg-background/80 backdrop-blur-md rounded border border-primary/20 text-[10px] text-primary uppercase tracking-[0.2em] font-bold">
              Before
            </div>
            <div className="absolute top-8 left-4 px-3 py-1 bg-background/80 backdrop-blur-md rounded border border-primary/20 text-[10px] text-primary uppercase tracking-[0.2em] font-bold">
              After
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
