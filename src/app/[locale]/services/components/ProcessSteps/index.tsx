import { getTranslations } from "next-intl/server";
import { ScrollReveal, ScrollStagger, StaggerItem } from "@/components/AnimatedSection";
import { PROCESS_STEPS } from "../../Logic/useProcessSteps";

export default async function ProcessSteps({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "servicesPage.process" });
  return (
    <section className="py-24 bg-[#FDFAF7]">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal animation="blurIn" className="text-center mb-14">
          <h2 className="text-3xl font-bold text-[#1C110A]">{t("title")}</h2>
        </ScrollReveal>
        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <StaggerItem key={step} animation="flipUp">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-[#C8692B] text-white font-bold flex items-center justify-center text-lg mb-4 shadow-md shadow-[#C8692B]/30">
                  {i + 1}
                </div>
                <h4 className="font-bold text-[#1C110A] mb-2">{t(`${step}.title`)}</h4>
                <p className="text-sm text-[#7A5C4A] leading-relaxed">{t(`${step}.desc`)}</p>
                {i < 3 && <div className="hidden lg:block absolute top-6 left-12 right-0 h-px bg-[#EAD8CB]" />}
              </div>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
