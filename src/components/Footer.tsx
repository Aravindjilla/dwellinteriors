import { Play, MapPin, Phone, Mail, Camera, Share2, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-surface border-t border-primary/10 pt-20 pb-10 px-6 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 relative z-10">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <h3 className="font-serif text-3xl text-gold-gradient tracking-tight">
            Dwell Interiors
          </h3>
          <p className="text-parchment-dim text-sm leading-relaxed max-w-xs">
            Hyderabad&apos;s premier interior design studio. We don&apos;t just design spaces; we forge sanctuaries of luxury and legend.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://youtube.com/@dwellinteriors5550?si=RySiEBee3gMH_Kdu" 
              target="_blank" 
              title="YouTube"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all"
            >
              <Play className="w-5 h-5" />
            </a>
            <a 
              href="https://www.instagram.com/dwellinteriorsparamdamulu/" 
              target="_blank"
              title="Instagram"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all"
            >
              <Camera className="w-5 h-5" />
            </a>
            <a 
              href="https://www.justdial.com/Hyderabad/Dwell-interiors-Behind-Honda-Showroom-Near-Uppal-Uppal/040PXX40-XX40-220324201100-G1Z4_BZDET" 
              target="_blank"
              title="Justdial"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="font-serif text-xl text-parchment mb-6">Navigations</h4>
          <ul className="space-y-4">
            {["Hero", "Services", "Portfolio", "About", "Contact"].map((item) => (
              <li key={item}>
                <Link 
                  href={`#${item.toLowerCase()}`} 
                  className="text-parchment-dim hover:text-primary text-sm transition-colors uppercase tracking-widest"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Column */}
        <div>
          <h4 className="font-serif text-xl text-parchment mb-6">Our Craft</h4>
          <ul className="space-y-4">
            {["Modular Kitchen", "Wardrobes", "TV Units", "False Ceilings", "Office Works"].map((item) => (
              <li key={item} className="text-parchment-dim text-sm hover:text-parchment transition-colors cursor-default">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="font-serif text-xl text-parchment mb-6">Contact Us</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <p className="text-parchment-dim text-sm leading-relaxed">
                Behind Honda Showroom, Near Uppal,<br />
                Hyderabad, Telangana - 500039
              </p>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <p className="text-parchment-dim text-sm">
                +91 77801 79943
              </p>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <p className="text-parchment-dim text-sm">
                hello@dwellinteriors.in
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-parchment-dim uppercase tracking-[.3em]">
          &copy; {new Date().getFullYear()} Dwell Interiors — Crafted in Hyderabad.
        </p>
        <p className="text-[10px] text-parchment-dim uppercase tracking-[.3em] text-center">
          All Rights Reserved. <span className="text-primary/40 mx-2">|</span> Design by Antigravity.
        </p>
      </div>
    </footer>
  );
}
