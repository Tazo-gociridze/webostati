import type { Metadata } from "next";
import Header from "@/components/Header";
import SliderLayout from "@/components/SliderLayout";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import CasesSection from "./components/CasesSection";

// ─── Per-locale SEO ────────────────────────────────────────────────────────────
const META = {
  ka: {
    title: "ვებ სტუდია საქართველოში — ვებსაიტების შექმნა | webostati",
    description: "webostati — ვქმნით სწრაფ, ლამაზ და SEO-ოპტიმიზებულ ვებსაიტებს ბიზნესებისთვის. ვებ დიზაინი, UI/UX, Next.js — თბილისი, საქართველო.",
    keywords: ["ვებ სტუდია","ვებ სტუდია თბილისი","ვებსაიტის შექმნა","webostati","Next.js სტუდია","სეო ოპტიმიზაცია"],
  },
  ru: {
    title: "Веб-студия в Грузии — Создание сайтов Тбилиси | webostati",
    description: "webostati — создаём быстрые, красивые SEO-оптимизированные сайты для бизнеса в Грузии. Next.js, React, UI/UX дизайн. Тбилиси.",
    keywords: ["веб студия Тбилиси","создание сайтов Грузия","сайт для бизнеса","SEO Тбилиси","webostati"],
  },
  en: {
    title: "Web Studio in Georgia — Website Development Tbilisi | webostati",
    description: "webostati — we build fast, beautiful, SEO-optimised websites for businesses in Georgia. Next.js, React, UI/UX design. Tbilisi.",
    keywords: ["web studio Georgia","website development Tbilisi","web design Georgia","webostati"],
  },
} as const;

type Locale = keyof typeof META;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const m = META[locale as Locale] ?? META.ka;
  return {
    title: m.title,
    description: m.description,
    keywords: [...m.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: { ka: "/ka", ru: "/ru", en: "/en", "x-default": "/ka" },
    },
    openGraph: { title: m.title, description: m.description, url: `/${locale}` },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header />
      <SliderLayout>
        <HeroSection locale={locale} />
        <ServicesSection locale={locale} />
        <CasesSection locale={locale} />
      </SliderLayout>
    </>
  );
}
