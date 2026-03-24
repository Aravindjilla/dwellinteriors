"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Reddy",
    location: "Uppal, Hyderabad",
    rating: 5,
    text: "Dwell Interiors transformed our 3BHK apartment into a luxury home. The modular kitchen design is absolutely stunning, and they delivered everything on time. Highly recommended!",
    project: "3BHK Apartment Interior",
  },
  {
    name: "Rajesh Kumar",
    location: "Habsiguda, Hyderabad",
    rating: 5,
    text: "From the initial 3D design to the final handover, the team was extremely professional. Our false ceiling and TV unit are the talk of the neighbourhood. Great value for money!",
    project: "Living Room & Bedroom",
  },
  {
    name: "Sneha & Vikram",
    location: "Nacharam, Hyderabad",
    rating: 5,
    text: "We hired Dwell Interiors for our villa interior and they exceeded all expectations. The pooja room and wardrobe designs are beautiful. The whole team is very responsive and creative!",
    project: "Villa Complete Interior",
  },
  {
    name: "Arjun Rao",
    location: "Tarnaka, Hyderabad",
    rating: 4,
    text: "Excellent work on our office interior. Clean, modern, and very functional. They understood our brand and delivered a workspace that truly represents us. Will work with them again!",
    project: "Commercial Office Space",
  },
];

export default function Testimonials() {
  return (
    <section className="relative z-10 py-32 px-6 bg-background overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-6">
            What Our Clients Say
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            Real feedback from happy homeowners across Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-8 rounded-2xl border-primary/10 hover:border-primary/30 transition-all duration-500 relative group"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < t.rating ? "text-primary fill-primary" : "text-primary/20"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-parchment/80 text-sm leading-relaxed mb-8 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Client Info */}
              <div className="flex items-center justify-between border-t border-primary/10 pt-6">
                <div>
                  <p className="font-serif text-lg text-parchment">{t.name}</p>
                  <p className="text-parchment-dim text-xs uppercase tracking-widest">{t.location}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] uppercase tracking-widest font-medium">
                  {t.project}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
