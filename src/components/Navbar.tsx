"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "About Us", href: "#about" },
  { name: "Reviews", href: "#testimonials" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  
  // Animate background opacity on scroll
  const bgDark = "rgba(18, 18, 18, 0.9)";
  const bgLight = "rgba(250, 250, 245, 0.9)";

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    [
      "rgba(18, 18, 18, 0)",
      theme === "dark" ? bgDark : bgLight,
    ]
  );

  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  const borderOpacity = useTransform(
    scrollY,
    [0, 100],
    ["rgba(212, 175, 55, 0)", "rgba(212, 175, 55, 0.1)"]
  );

  return (
    <motion.nav
      style={{
        backgroundColor,
        backdropFilter: backdropBlur,
        borderColor: borderOpacity,
      }}
      className="fixed top-0 left-0 right-0 z-[100] border-b transition-all duration-300 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary/20 group-hover:border-primary transition-colors">
            <Image
              src="/logo.png"
              alt="Dwell Interiors Logo"
              fill
              className="object-cover"
            />
          </div>
          <span className="font-serif text-xl text-gold-gradient hidden md:block">
            Dwell Interiors
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-parchment-dim hover:text-primary text-sm uppercase tracking-widest transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative w-10 h-10 rounded-full border border-primary/20 hover:border-primary/50 flex items-center justify-center transition-all hover:bg-primary/10 group"
            aria-label="Toggle theme"
          >
            <Sun className={`w-4 h-4 text-primary absolute transition-all duration-300 ${theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"}`} />
            <Moon className={`w-4 h-4 text-primary absolute transition-all duration-300 ${theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`} />
          </button>

          <Link
            href="#hero"
            className="px-6 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm uppercase tracking-widest hover:bg-primary hover:text-background transition-all"
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Moon className="w-4 h-4 text-primary" />
            ) : (
              <Sun className="w-4 h-4 text-primary" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-primary p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-primary/10 flex flex-col items-center py-10 gap-8 md:hidden shadow-2xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-parchment text-lg uppercase tracking-widest"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#hero"
            onClick={() => setIsOpen(false)}
            className="px-8 py-3 bg-primary text-background rounded-full font-bold uppercase tracking-widest"
          >
            Consult Now
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
