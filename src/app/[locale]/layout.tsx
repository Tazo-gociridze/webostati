import type { Metadata } from "next";
import { Manrope, Space_Grotesk, Noto_Sans_Georgian } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import ScrollProgress from "@/components/ScrollProgress";
import "../globals.css";

// ─── Fonts ─────────────────────────────────────────────────────────────────────
const fontManrope  = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });
const fontGrotesk  = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["300","400","500","600","700"], display: "swap" });
const fontGeorgian = Noto_Sans_Georgian({ subsets: ["georgian"], variable: "--font-georgian", weight: ["300","400","500","600","700"], display: "swap" });

// ─── SEO constants ─────────────────────────────────────────────────────────────
export const BASE_URL = "https://webostati.ge";

const LOCALE_META = {
  ka: {
    title: "webostati — ვებ სტუდია | ვებსაიტების შექმნა საქართველოში",
    description: "webostati — ვებ სტუდია თბილისი, საქართველო. სწრაფი, ლამაზი და SEO-ოპტიმიზებული ვებსაიტები ბიზნესისთვის. ვებ დიზაინი, UI/UX, Next.js, React.",
    keywords: ["ვებ სტუდია","ვებ სტუდია საქართველოში","ვებ სტუდია თბილისი","ვებსაიტის შექმნა","სეო ოპტიმიზაცია","ვებ დიზაინი","UI UX დიზაინი","webostati","Next.js","React"],
    ogLocale: "ka_GE",
  },
  ru: {
    title: "webostati — Веб-студия в Грузии | Разработка сайтов Тбилиси",
    description: "webostati — профессиональная веб-студия в Тбилиси, Грузия. Разработка сайтов, SEO-оптимизация, UI/UX дизайн. Next.js, React. Быстро, красиво, результат.",
    keywords: ["веб студия Тбилиси","веб студия Грузия","разработка сайтов Тбилиси","создание сайтов Грузия","SEO Тбилиси","веб дизайн Грузия","webostati","сайт под ключ"],
    ogLocale: "ru_RU",
  },
  en: {
    title: "webostati — Web Studio in Georgia | Website Development Tbilisi",
    description: "webostati is a professional web studio in Tbilisi, Georgia. Fast, beautiful, SEO-optimised websites for businesses. Next.js, React, UI/UX design.",
    keywords: ["web studio Georgia","web studio Tbilisi","website development Georgia","web design Tbilisi","SEO Georgia","web agency Tbilisi","webostati","Next.js development"],
    ogLocale: "en_US",
  },
} as const;

type Locale = keyof typeof LOCALE_META;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = LOCALE_META[locale as Locale] ?? LOCALE_META.ka;

  return {
    metadataBase: new URL(BASE_URL),
    title: { default: meta.title, template: "%s | webostati" },
    description: meta.description,
    keywords: [...meta.keywords],
    alternates: {
      canonical: `/${locale}`,
      languages: { ka: "/ka", ru: "/ru", en: "/en", "x-default": "/ka" },
    },
    openGraph: {
      type: "website",
      siteName: "webostati",
      locale: meta.ogLocale,
      url: `/${locale}`,
      title: meta.title,
      description: meta.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "webostati" }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

// ─── Structured data (LocalBusiness + WebSite) ─────────────────────────────────
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${BASE_URL}/#organization`,
      "name": "webostati",
      "url": BASE_URL,
      "logo": { "@type": "ImageObject", "url": `${BASE_URL}/webostati_logo_big_w_plain.svg` },
      "address": { "@type": "PostalAddress", "addressLocality": "Tbilisi", "addressCountry": "GE" },
      "areaServed": { "@type": "Country", "name": "Georgia" },
      "knowsLanguage": ["ka", "ru", "en"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Web Studio Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Web Development",  "url": `${BASE_URL}/en/services` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO Optimisation", "url": `${BASE_URL}/en/services` } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "UI/UX Design",     "url": `${BASE_URL}/en/services` } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      "url": BASE_URL,
      "name": "webostati",
      "publisher": { "@id": `${BASE_URL}/#organization` },
      "inLanguage": ["ka", "ru", "en"],
    },
  ],
};

// ─── Layout ────────────────────────────────────────────────────────────────────
type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "ka" | "ru" | "en")) notFound();
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${fontManrope.variable} ${fontGrotesk.variable} ${fontGeorgian.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <ScrollProgress />
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
