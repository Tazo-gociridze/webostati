import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import ServiceCards from "./components/ServiceCards";
import ProcessSteps from "./components/ProcessSteps";
import CTASection from "./components/CTASection";

// ─── Per-locale SEO ────────────────────────────────────────────────────────────
const META = {
  ka: {
    title: "მომსახურება — ვებ სტუდია webostati | SEO, UI/UX, ვებ დეველოფმენტი",
    description: "webostati სერვისები: ვებსაიტების შექმნა, SEO ოპტიმიზაცია, UI/UX დიზაინი, მობილური ვერსია. კომპლექსური ციფრული გადაწყვეტები საქართველოში.",
    keywords: ["ვებ სერვისები","SEO ოპტიმიზაცია","UI UX დიზაინი","ვებ დეველოფმენტი","webostati მომსახურება"],
  },
  ru: {
    title: "Услуги — Веб-студия webostati | SEO, UI/UX, Разработка сайтов",
    description: "Услуги webostati: разработка сайтов, SEO-оптимизация, UI/UX дизайн, мобильная адаптация. Комплексные digital-решения для бизнеса в Грузии.",
    keywords: ["услуги веб студии","SEO оптимизация Грузия","разработка сайтов","UI UX дизайн Тбилиси","webostati услуги"],
  },
  en: {
    title: "Services — Web Studio webostati | SEO, UI/UX, Web Development",
    description: "webostati services: website development, SEO optimisation, UI/UX design, mobile-first development. End-to-end digital solutions for businesses in Georgia.",
    keywords: ["web development services Georgia","SEO optimisation Tbilisi","UI UX design Georgia","webostati services"],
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
      canonical: `/${locale}/services`,
      languages: { ka: "/ka/services", ru: "/ru/services", en: "/en/services", "x-default": "/ka/services" },
    },
    openGraph: { title: m.title, description: m.description, url: `/${locale}/services` },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <Header />
      <main>
        <HeroSection locale={locale} />
        <ServiceCards locale={locale} />
        <ProcessSteps locale={locale} />
        <CTASection locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
