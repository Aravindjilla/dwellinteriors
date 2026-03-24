"use client";

import { motion } from "framer-motion";
import { ClipboardList, Monitor, Hammer, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Consultation",
    desc: "Free site visit & requirement gathering. We understand your lifestyle, budget, and design preferences.",
  },
  {
    icon: Monitor,
    step: "02",
    title: "3D Design",
    desc: "Realistic 3D visualization of your space. You approve every detail before we begin work.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Execution",
    desc: "Expert craftsmen bring designs to life with premium materials and precise attention to detail.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Handover",
    desc: "Final walkthrough & quality check. Move into your dream space with complete peace of mind.",
  },
];

export default function DesignProcess() {
  return (
    <section className="relative z-10 py-32 px-6 bg-surface/20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Our Design Process
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            From the first consultation to the final handover — here&apos;s how we bring your dream interiors to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-px bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative text-center group"
            >
              {/* Step Number Badge */}
              <div className="relative mx-auto w-20 h-20 mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-500" />
                <div className="absolute inset-2 rounded-full bg-surface/80 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                {/* Step Number */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-background text-xs font-bold flex items-center justify-center shadow-lg">
                  {step.step}
                </div>
              </div>

              <h3 className="font-serif text-2xl text-parchment mb-4 group-hover:text-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-parchment-dim text-sm leading-relaxed max-w-xs mx-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
