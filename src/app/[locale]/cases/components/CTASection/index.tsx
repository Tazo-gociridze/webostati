import { getTranslations } from "next-intl/server";
import { ScrollReveal } from "@/components/AnimatedSection";

const CTA_EMAIL = "info@webostati.ge";

export default async function CTASection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  return (
    <section className="py-24 bg-linear-to-br from-[#C8692B] to-[#8B3A1C]">
      <ScrollReveal animation="scaleIn" className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">{t("title")}</h2>
        <p className="text-orange-100 mb-8">{t("subtitle")}</p>
        <a href={`mailto:${CTA_EMAIL}`} className="inline-block bg-white text-[#C8692B] font-bold px-8 py-3 rounded-xl hover:bg-orange-50 transition-colors shadow-lg">
          {t("button")}
        </a>
      </ScrollReveal>
    </section>
  );
}
