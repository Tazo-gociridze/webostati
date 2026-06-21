export const CASES_HERO_IMAGE = "https://images.pexels.com/photos/2653362/pexels-photo-2653362.jpeg?auto=compress&cs=tinysrgb&w=1920";

export const CASES_DATA = [
  { id: 1, title: "Restaurants Georgia", category: "web",       gradient: "from-[#C8692B] to-[#8B3A1C]", tags: ["Next.js", "Tailwind", "SEO"]          },
  { id: 2, title: "Tbilisi Real Estate", category: "ecommerce", gradient: "from-[#2A8282] to-[#1E6060]",  tags: ["React", "Node.js", "PostgreSQL"]       },
  { id: 3, title: "Legal Firm Tbilisi",  category: "landing",   gradient: "from-[#8B5E3C] to-[#5C3D2A]", tags: ["Next.js", "SEO", "Analytics"]          },
  { id: 4, title: "Georgian Wine Shop",  category: "ecommerce", gradient: "from-[#C8692B] to-[#2A8282]",  tags: ["E-Commerce", "Stripe", "CMS"]          },
  { id: 5, title: "Medical Clinic",      category: "web",       gradient: "from-[#1E6060] to-[#1C110A]",  tags: ["React", "Calendar", "CRM"]             },
  { id: 6, title: "IT Startup Landing",  category: "landing",   gradient: "from-[#A3521E] to-[#C8692B]",  tags: ["Next.js", "Motion", "TypeScript"]      },
] as const;

export const CARD_ANIMATIONS = ["flipUp", "rotateIn", "scaleIn", "slideLeft", "flipUp", "blurIn"] as const;
