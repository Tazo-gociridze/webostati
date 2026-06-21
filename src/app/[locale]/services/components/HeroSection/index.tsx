import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ScrollReveal } from "@/components/AnimatedSection";
import { SERVICES_IMAGES } from "../../Logic/useServiceCards";

export default async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "servicesPage.hero" });
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={SERVICES_IMAGES.DESIGN_DESK} alt="Services" fill className="object-cover" quality={80} />
        <div className="absolute inset-0 bg-[#1C110A]/75" />
      </div>
      <ScrollReveal animation="scaleIn" className="mx-auto max-w-6xl px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t("title")}</h1>
        <p className="text-lg text-white/75 max-w-xl mx-auto">{t("subtitle")}</p>
      </ScrollReveal>
    </section>
  );
}
