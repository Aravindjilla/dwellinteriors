"use client";

import Image from "next/image";
import Counter from "@/components/Counter";

const stats = [
  { label: "Projects Finished", value: 100, suffix: "+", delay: "400" },
  { label: "Happy Clients", value: 50, suffix: "+", delay: "500" },
  { label: "Average Rating", value: 4.9, suffix: "★", delay: "600", decimals: 1 },
];

export default function TheGuild() {
  return (
    <section className="relative z-10 py-32 px-6 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Left: Content */}
        <div data-aos="fade-right">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-8 leading-tight">
            About <br /> Dwell Interiors
          </h2>
          <div className="w-20 h-1 bg-primary/30 mb-8" />
          <p className="text-parchment-dim text-lg leading-relaxed mb-8">
            Dwell Interiors is dedicated to creating high-end, luxury spaces across Hyderabad. We combine expert craftsmanship with modern design to transform your vision into reality.
          </p>
          <p className="text-parchment-dim text-lg leading-relaxed mb-12">
            Based in Uppal, we specialize in a full range of interior solutions, ensuring every corner of your home reflects your style and sophistication.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-primary/10">
            {stats.map((stat, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={stat.delay}>
                <div className="text-3XL md:text-4xl font-serif text-primary font-bold mb-2">
                  <Counter 
                    value={stat.value} 
                    suffix={stat.suffix} 
                    decimals={stat.decimals || 0} 
                  />
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-parchment/40">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Immersive Image with Gold Frame */}
        <div className="relative group" data-aos="zoom-in" data-aos-delay="200">
          <div className="absolute -inset-4 border border-primary/20 rounded-2xl group-hover:border-primary/40 transition-colors duration-700 pointer-events-none" />
          <div className="absolute -inset-8 border border-primary/10 rounded-2xl group-hover:border-primary/20 transition-colors duration-1000 pointer-events-none" />
          
          <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/about-office.png"
              alt="Dwell Interiors Headquarters"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            
            <div className="absolute bottom-8 left-8">
              <p className="font-serif text-2xl text-parchment italic">&apos;Luxury Interiors&apos;</p>
              <p className="text-primary text-xs uppercase tracking-widest mt-2">— Since 2012</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
