import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import AOSInit from "@/components/AOSInit";
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://dwellinteriors.in";

export const viewport: Viewport = {
  themeColor: "#D4AF37",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Dwell Interiors | Luxury Interior Design in Hyderabad",
    template: "%s | Dwell Interiors Hyderabad",
  },

  description:
    "Dwell Interiors — Hyderabad's premier luxury interior design studio near Uppal. Specialists in modular kitchens, wardrobes, TV units, false ceilings, false grid ceilings, office interiors & full home renovation. Book a free consultation today.",

  keywords: [
    "interior design Hyderabad",
    "modular kitchen Hyderabad",
    "modular kitchen Uppal",
    "luxury interior design Hyderabad",
    "home renovation Hyderabad",
    "false ceiling Hyderabad",
    "wardrobe design Hyderabad",
    "TV unit design Hyderabad",
    "office interior Hyderabad",
    "interior designers near me",
    "Dwell Interiors",
    "Dwell Interiors Hyderabad",
    "interior design Uppal",
    "interior design Telangana",
    "full home interior Hyderabad",
    "modular furniture Hyderabad",
    "best interior designer Hyderabad",
  ],

  authors: [{ name: "Dwell Interiors", url: BASE_URL }],
  creator: "Dwell Interiors",
  publisher: "Dwell Interiors",

  // Canonical
  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Dwell Interiors",
    title: "Dwell Interiors | Luxury Interior Design in Hyderabad",
    description:
      "Transform your home with Hyderabad's most trusted interior designers. Modular kitchens, wardrobes, false ceilings & more. Free consultation available.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dwell Interiors — Luxury Interior Design Hyderabad",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Dwell Interiors | Luxury Interior Design in Hyderabad",
    description:
      "Hyderabad's premier luxury interior design studio. Modular kitchens, wardrobes, false ceilings & more.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
    shortcut: "/logo.png",
  },

  verification: {
    // Add your Google Search Console verification token here when ready
    // google: "your-google-verification-token",
  },

  category: "interior design",
};

// JSON-LD Structured Data
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BASE_URL,
  name: "Dwell Interiors",
  alternateName: "Dwellinteriors",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  image: `${BASE_URL}/hero-bg.png`,
  description:
    "Dwell Interiors is Hyderabad's premier luxury interior design studio, specializing in modular kitchens, wardrobes, TV units, false ceilings, furniture, electrical work, and office interiors.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Behind Honda Showroom, Near Uppal",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500039",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.4065,
    longitude: 78.5595,
  },
  telephone: "+917780179943",
  priceRange: "₹₹₹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://youtube.com/@dwellinteriors5550",
    "https://www.instagram.com/dwellinteriorsparamdamulu/",
    "https://www.justdial.com/Hyderabad/Dwell-interiors-Behind-Honda-Showroom-Near-Uppal-Uppal/040PXX40-XX40-220324201100-G1Z4_BZDET",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Interior Design Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Modular Kitchen Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wardrobe & Loft Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "TV Unit Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "False Ceiling & Grid Ceiling" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Living Room Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bedroom Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Furniture (Tables & Sofa)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pooja Room Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hall Partitions" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dining Room Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kids Room Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Crockery Unit Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Storage Units" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical & LAN" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office Interiors" } },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "47",
    bestRating: "5",
  },
};

// FAQ Structured Data for Google Rich Results
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does interior design cost in Hyderabad?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Interior design costs in Hyderabad typically range from ₹4 Lakh to ₹15+ Lakh depending on the property size, scope, and material selections. At Dwell Interiors, we provide a transparent cost breakdown after a free consultation.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a full home interior take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard 2-3 BHK apartment interior typically takes 45 to 60 days from design approval to handover. Larger projects like villas or commercial spaces may take 60-90 days.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide 3D designs before execution?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Every project starts with detailed 3D visualizations. You'll see exactly how your space will look before work begins. You can request changes until you're 100% satisfied.",
      },
    },
    {
      "@type": "Question",
      name: "Which areas in Hyderabad do you serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We serve all areas of Hyderabad and Secunderabad, including Uppal, Habsiguda, Nacharam, Tarnaka, Dilsukhnagar, Kukatpally, Gachibowli, Kondapur, and Madhapur. We also take projects across Telangana.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ThemeProvider>
          <CustomCursor />
          <AOSInit />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
