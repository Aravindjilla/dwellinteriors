"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 md:hidden pointer-events-none"
        >
          <div className="max-w-md mx-auto flex gap-3 pointer-events-auto">
            <a 
              href="tel:+917780179943"
              className="flex-1 bg-white text-background font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-transform"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <button 
              onClick={() => {
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex-1 bg-primary text-background font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-transform"
            >
              <MessageSquare className="w-5 h-5" />
              Get Quote
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
