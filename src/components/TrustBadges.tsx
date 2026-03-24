"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const badges = [
  { label: "100+ Projects Delivered", highlight: "100+" },
  { label: "Free 3D Design", highlight: "Free" },
  { label: "On-Time Delivery", highlight: "On-Time" },
  { label: "10+ Years Experience", highlight: "10+" },
  { label: "Premium Materials", highlight: "Premium" },
];

export default function TrustBadges() {
  return (
    <section className="relative z-10 py-12 bg-primary/5 border-y border-primary/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="flex items-center gap-2 text-parchment/70"
            >
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm font-medium tracking-wide whitespace-nowrap">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
