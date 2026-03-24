"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Send, Phone, User, Building2, ChevronDown } from "lucide-react";

export default function EpicHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => setFormStatus("success"), 1500);
  };

  return (
    <section ref={ref} aria-label="Hero - Interior Design by Dwell Interiors Hyderabad" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* ── Parallax Background ── */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 scale-110"
      >
        <Image
          src="/hero-bg.png"
          alt="Luxury interior design living room by Dwell Interiors Hyderabad"
          fill
          priority
          className="object-cover brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
      </motion.div>

      {/* ── Main Content ── */}
      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full pt-20">
        
        {/* Cinematic Heading (Left) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs uppercase tracking-[0.2em] mb-6 backdrop-blur-sm"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Premium Interior Design in Hyderabad
          </motion.div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] mb-8">
            <span className="text-gold-gradient block drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              Transform Your Space.
            </span>
            <span className="text-parchment drop-shadow-lg text-4xl md:text-5xl lg:text-7xl">
              Into a Masterpiece.
            </span>
          </h1>

          <p className="text-parchment-dim text-lg md:text-xl max-w-xl leading-relaxed mb-10 lg:pr-12">
            Where legendary craft meets modern luxury. We build spaces that don&apos;t just look grand—they feel eternal.
          </p>

          <div className="hidden lg:flex items-center gap-8 mt-12 border-t border-primary/10 pt-12">
            <div>
              <p className="text-primary font-serif text-3xl font-bold">100+</p>
              <p className="text-parchment-dim text-xs uppercase tracking-widest mt-1">Quests Completed</p>
            </div>
            <div className="w-px h-10 bg-primary/20" />
            <div>
              <p className="text-primary font-serif text-3xl font-bold">50+</p>
              <p className="text-parchment-dim text-xs uppercase tracking-widest mt-1">Happy Families</p>
            </div>
            <div className="w-px h-10 bg-primary/20" />
            <div>
              <p className="text-primary font-serif text-3xl font-bold">4.9★</p>
              <p className="text-parchment-dim text-xs uppercase tracking-widest mt-1">Client Rating</p>
            </div>
          </div>
        </motion.div>

        {/* Lead Gen Form (Right) */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 70, 
            damping: 15, 
            delay: 0.5 
          }}
          className="lg:col-span-5"
        >
          <div className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden group border-primary/20 hover:border-primary/40 transition-colors duration-500 shadow-2xl">
            {/* Subtle light sweep animation on hover */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
               <div className="absolute -inset-[100%] translate-x-[-100%] bg-gradient-to-r from-transparent via-primary/5 to-transparent skew-x-[-25deg] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out" />
            </div>

            <div className="relative z-10">
              <h2 className="font-serif text-3xl text-parchment mb-2">Free Consultation</h2>
              <p className="text-parchment-dim text-sm mb-8">Get expert design advice for your dream home.</p>

              <form onSubmit={handleSubmit} aria-label="Free interior design consultation request form" className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-primary font-medium ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Aravind Jilla" 
                      className="w-full bg-surface/50 border border-primary/20 rounded-lg py-3 pl-10 pr-4 text-parchment placeholder:text-parchment/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-primary font-medium ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                    <input 
                      type="tel" 
                      required
                      placeholder="+91 00000 00000" 
                      className="w-full bg-surface/50 border border-primary/20 rounded-lg py-3 pl-10 pr-4 text-parchment placeholder:text-parchment/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-widest text-primary font-medium ml-1">Property Type</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60 pointer-events-none" />
                    <select 
                      required
                      defaultValue=""
                      className="w-full appearance-none bg-surface/50 border border-primary/20 rounded-lg py-3 pl-10 pr-10 text-parchment focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all font-sans cursor-pointer relative z-20"
                    >
                      <option value="" disabled>Select property type</option>
                      <option value="apartment">Apartment</option>
                      <option value="villa">Villa</option>
                      <option value="commercial">Commercial</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60 pointer-events-none" />
                  </div>
                </div>

                <button 
                  disabled={formStatus !== "idle"}
                  className="w-full mt-6 bg-primary hover:bg-primary-light disabled:bg-primary/50 text-background font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all group/btn transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/10 overflow-hidden relative"
                >
                  {formStatus === "idle" && (
                    <>
                      <span>Get Free Consultation</span>
                      <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {formStatus === "submitting" && (
                    <div className="w-6 h-6 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  )}
                  {formStatus === "success" && (
                    <span className="animate-in zoom-in duration-300">Quest Initiated!</span>
                  )}
                </button>

                <p className="text-[10px] text-center text-parchment-dim mt-4 uppercase tracking-tighter">
                  By clicking, you agree to start an epic transformation.
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <div className="w-6 h-10 rounded-full border border-primary/30 flex justify-center p-1">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
