export const SERVICES_IMAGES = {
  DESIGN_DESK: "https://images.pexels.com/photos/7172647/pexels-photo-7172647.jpeg?auto=compress&cs=tinysrgb&w=1200",
  LAPTOP_CODE: "https://images.pexels.com/photos/6424590/pexels-photo-6424590.jpeg?auto=compress&cs=tinysrgb&w=1200",
} as const;

export const ALL_SERVICES = [
  { key: "web",    icon: "🌐", accent: "#C8692B", img: SERVICES_IMAGES.LAPTOP_CODE },
  { key: "seo",    icon: "📈", accent: "#2A8282", img: null },
  { key: "design", icon: "🎨", accent: "#8B5E3C", img: SERVICES_IMAGES.DESIGN_DESK },
  { key: "mobile", icon: "📱", accent: "#C8692B", img: null },
] as const;
