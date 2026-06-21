import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ScrollReveal } from "@/components/AnimatedSection";
import { CASES_HERO_IMAGE } from "../../Logic/useCaseGrid";

export default async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "casesPage.hero" });
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={CASES_HERO_IMAGE} alt="Cases" fill className="object-cover" quality={80} />
        <div className="absolute inset-0 bg-[#1C110A]/72" />
      </div>
      <ScrollReveal animation="blurIn" className="mx-auto max-w-6xl px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t("title")}</h1>
        <p className="text-lg text-white/75 max-w-xl mx-auto">{t("subtitle")}</p>
      </ScrollReveal>
    </section>
  );
}
