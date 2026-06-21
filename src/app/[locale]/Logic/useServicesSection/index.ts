export const HOME_SERVICE_IMAGES = {
  CODE_SCREEN: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=800",
  DEV_DESK:    "https://images.pexels.com/photos/16323580/pexels-photo-16323580.jpeg?auto=compress&cs=tinysrgb&w=800",
} as const;

export const HOME_SERVICES = [
  { key: "web",    icon: "🌐", img: HOME_SERVICE_IMAGES.CODE_SCREEN },
  { key: "seo",    icon: "📈", img: null },
  { key: "design", icon: "🎨", img: HOME_SERVICE_IMAGES.DEV_DESK },
  { key: "mobile", icon: "📱", img: null },
] as const;
