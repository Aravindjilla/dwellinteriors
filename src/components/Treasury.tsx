"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";

const portfolio = [
  { id: 1, src: "/kitchen.png", title: "Midnight Modular Kitchen", category: "Kitchen", size: "lg" },
  { id: 2, src: "/living.png", title: "Emerald Grand Hall", category: "Living Room", size: "md" },
  { id: 3, src: "/wardrobe.png", title: "Walnut Master Wardrobe", category: "Bedroom", size: "md" },
  { id: 4, src: "/ceiling.png", title: "Artistic Layered Ceiling", category: "Ceiling", size: "lg" },
];

export default function Treasury() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedItem = portfolio.find((item) => item.id === selectedId);

  return (
    <section className="relative z-10 py-32 px-6 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gold-gradient mb-6">
            The Treasury
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            A curated visual chronicle of our most legendary design quests in Hyderabad.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-[400px]">
          {portfolio.map((item) => (
            <motion.div
              key={item.id}
              layoutId={`card-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className={`relative rounded-3xl overflow-hidden cursor-pointer group shadow-2xl ${
                item.size === "lg" ? "md:row-span-2" : "md:row-span-1"
              }`}
              data-aos="fade-up"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 brightness-[0.6] group-hover:brightness-100"
              />
              
              {/* Overlay Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              {/* Content on Hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-primary text-xs uppercase tracking-[0.2em] mb-2">
                  {item.category}
                </span>
                <h3 className="font-serif text-2xl text-parchment mb-4">
                  {item.title}
                </h3>
                <div className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <Maximize2 className="w-5 h-5 text-primary" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Expansion */}
      <AnimatePresence>
        {selectedId && selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-background/95 backdrop-blur-xl"
            />
            
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative w-full max-w-5xl h-[80vh] md:h-full rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.2)] bg-surface"
            >
              <Image
                src={selectedItem.src}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
              
              {/* Info Bar */}
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-background to-transparent pt-32">
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.2 }}
                 >
                   <span className="text-primary text-sm uppercase tracking-[0.3em] font-bold mb-4 block">
                      Project Archive // {selectedItem.category}
                   </span>
                   <h3 className="font-serif text-4xl md:text-6xl text-gold-gradient mb-6">
                      {selectedItem.title}
                   </h3>
                   <p className="text-parchment-dim text-lg max-w-2xl">
                      A testament to our guild&apos;s commitment to perfection. This space was forged in Hyderabad using premium materials and legendary craftsmanship.
                   </p>
                 </motion.div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-background hover:scale-110 active:scale-95 transition-transform z-10"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
