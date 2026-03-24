"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  UtensilsCrossed, 
  Layers, 
  Tv, 
  Archive, 
  Sparkles, 
  Armchair, 
  Network, 
  Briefcase,
  Sun,
  Columns,
  Bed,
  Sofa,
  GlassWater,
  Bath,
  Baby,
  Wine,
  ArrowRight 
} from "lucide-react";
import React from "react";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Modular Kitchen",
    desc: "Smart, ergonomic kitchens with premium finishes and maximum storage efficiency.",
    delay: "0",
  },
  {
    icon: Layers,
    title: "Wardrobes & Loft",
    desc: "Custom wardrobes and loft storage designed to match your lifestyle perfectly.",
    delay: "100",
  },
  {
    icon: Tv,
    title: "TV Unit",
    desc: "Stylish entertainment units that become the centrepiece of your living room.",
    delay: "200",
  },
  {
    icon: Sparkles,
    title: "False Ceiling & Grid",
    desc: "Modern ceiling designs with ambient lighting that elevate any room instantly.",
    delay: "300",
  },
  {
    icon: Sofa,
    title: "Living Room Design",
    desc: "Complete living room interiors — from furniture layout to decor and lighting.",
    delay: "400",
  },
  {
    icon: Bed,
    title: "Bedroom Design",
    desc: "Relaxing, well-designed bedrooms with custom headboards, lighting, and storage.",
    delay: "500",
  },
  {
    icon: Armchair,
    title: "Furniture (Tables, Sofa)",
    desc: "Bespoke furniture pieces crafted for comfort, durability, and elegant living.",
    delay: "600",
  },
  {
    icon: Sun,
    title: "Pooja Room",
    desc: "Beautifully designed prayer spaces with traditional elements and modern finishes.",
    delay: "700",
  },
  {
    icon: Columns,
    title: "Hall Partitions",
    desc: "Smart dividers that define your space while keeping it open and airy.",
    delay: "800",
  },
  {
    icon: GlassWater,
    title: "Dining Room",
    desc: "Elegant dining areas designed for family meals and memorable gatherings.",
    delay: "900",
  },
  {
    icon: Bath,
    title: "Bathroom Design",
    desc: "Modern bathroom interiors with premium tiles, fixtures, and vanity units.",
    delay: "1000",
  },
  {
    icon: Baby,
    title: "Kids Room",
    desc: "Fun, safe, and functional rooms designed to grow with your child.",
    delay: "1100",
  },
  {
    icon: Wine,
    title: "Crockery Unit",
    desc: "Display and store your fine crockery in elegantly designed showcase units.",
    delay: "1200",
  },
  {
    icon: Archive,
    title: "Storage Units",
    desc: "Smart, integrated storage solutions that keep your home organized and clutter-free.",
    delay: "1300",
  },
  {
    icon: Network,
    title: "Electrical & LAN",
    desc: "Precision wiring and networking for the modern, connected smart home.",
    delay: "1400",
  },
  {
    icon: Briefcase,
    title: "Office Interiors",
    desc: "Professional workspaces designed for productivity, branding, and employee comfort.",
    delay: "1500",
  },
];

function TiltCard({ service }: { service: typeof services[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      data-aos="fade-up"
      data-aos-delay={service.delay}
      className="glass p-8 rounded-2xl group border-primary/10 hover:border-primary/40 transition-all duration-300 relative overflow-hidden flex flex-col h-full bg-surface/30 cursor-crosshair"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 translate-x-4 translate-y--4 group-hover:translate-x-0 group-hover:translate-y-0"
      >
         <service.icon className="w-20 h-20" />
      </div>
      
      <div 
        style={{ transform: "translateZ(25px)" }}
        className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 group-hover:bg-primary transition-all duration-500"
      >
        <service.icon className="w-6 h-6 text-primary group-hover:text-background transition-colors" />
      </div>

      <h3 
        style={{ transform: "translateZ(30px)" }}
        className="font-serif text-2xl text-parchment mb-4 group-hover:text-primary transition-colors"
      >
        {service.title}
      </h3>
      
      <p 
        style={{ transform: "translateZ(15px)" }}
        className="text-parchment-dim text-sm leading-relaxed mb-6 flex-grow"
      >
        {service.desc}
      </p>

      <div 
        style={{ transform: "translateZ(20px)" }}
        className="flex items-center gap-2 text-primary font-medium text-xs uppercase tracking-widest group-hover:gap-3 transition-all cursor-pointer mt-auto"
      >
        Learn More <ArrowRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="relative z-10 py-32 px-6 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20" data-aos="fade-up">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-gold-gradient mb-6">
            Our Interior Services
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-parchment-dim text-lg max-w-2xl mx-auto">
            From foundation to finish, we offer a complete range of interior design solutions for your home and office.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <TiltCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
