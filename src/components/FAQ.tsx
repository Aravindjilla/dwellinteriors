"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How much does interior design cost in Hyderabad?",
    answer: "Interior design costs in Hyderabad typically range from ₹4 Lakh to ₹15+ Lakh depending on the property size, scope, and material selections. At Dwell Interiors, we provide a transparent cost breakdown after a free consultation — no hidden charges.",
  },
  {
    question: "How long does a full home interior take?",
    answer: "A standard 2-3 BHK apartment interior typically takes 45 to 60 days from design approval to handover. Larger projects like villas or commercial spaces may take 60-90 days. We always deliver on the committed timeline.",
  },
  {
    question: "Do you provide 3D designs before execution?",
    answer: "Yes! Every project starts with detailed 3D visualizations. You'll see exactly how your space will look before a single nail is hammered. You can request changes and iterations until you're 100% satisfied.",
  },
  {
    question: "What warranty do you offer on your work?",
    answer: "We offer a comprehensive warranty on all our work, covering materials and craftsmanship. Specific warranty terms vary by product category (modular furniture, false ceilings, etc.) and will be clearly communicated during the consultation.",
  },
  {
    question: "Do you work on commercial and office interiors?",
    answer: "Absolutely. We specialize in both residential and commercial interiors — including offices, showrooms, and retail spaces. Our team ensures your workspace reflects your brand identity while being functional and productive.",
  },
  {
    question: "Which areas in Hyderabad do you serve?",
    answer: "We serve all areas of Hyderabad and Secunderabad, including Uppal, Habsiguda, Nacharam, Tarnaka, Dilsukhnagar, Kukatpally, Gachibowli, Kondapur, and Madhapur. We also take projects across Telangana.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative z-10 py-32 px-6 bg-surface/20 overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-6">
            Frequently Asked Questions
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            Everything you need to know about working with Dwell Interiors.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="glass rounded-xl overflow-hidden border-primary/10 hover:border-primary/20 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-serif text-lg text-parchment group-hover:text-primary transition-colors pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-parchment-dim text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
