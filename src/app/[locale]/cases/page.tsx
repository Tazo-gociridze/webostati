import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import FilterBar from "./components/FilterBar";
import CaseGrid from "./components/CaseGrid";
import CTASection from "./components/CTASection";

// ─── Per-locale SEO ────────────────────────────────────────────────────────────
const META = {
  ka: {
    title: "პროექტები — webostati ვებ სტუდიის პორტფოლიო | საქართველო",
    description: "webostati პორტფოლიო: კორპორატიული ვებსაიტები, ელ. კომერცია, ლენდინგ გვერდები. რეალური პროექტები გრუზინული ბიზნესებისთვის.",
    keywords: ["პორტფოლიო","ვებ პროექტები","webostati პროექტები","ვებ კეისები","კორპორატიული ვებსაიტი"],
  },
  ru: {
    title: "Кейсы — Портфолио веб-студии webostati | Грузия",
    description: "Портфолио webostati: корпоративные сайты, интернет-магазины, лендинги. Реальные проекты для реального бизнеса в Грузии. Тбилиси.",
    keywords: ["портфолио веб студии","кейсы","webostati проекты","сайты Тбилиси","разработка сайтов Грузия"],
  },
  en: {
    title: "Cases — Portfolio of webostati Web Studio | Georgia",
    description: "webostati portfolio: corporate websites, e-commerce, landing pages. Real projects for businesses in Georgia. Tbilisi web studio.",
    keywords: ["web studio portfolio","website cases","webostati projects","Georgia web projects","Tbilisi web development"],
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
      canonical: `/${locale}/cases`,
      languages: { ka: "/ka/cases", ru: "/ru/cases", en: "/en/cases", "x-default": "/ka/cases" },
    },
    openGraph: { title: m.title, description: m.description, url: `/${locale}/cases` },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default async function CasesPage({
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
        <FilterBar locale={locale} />
        <CaseGrid locale={locale} />
        <CTASection locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
