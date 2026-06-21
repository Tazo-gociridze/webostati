import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { ScrollReveal, ScrollStagger, StaggerItem, TiltCard, SplitChars } from "@/components/AnimatedSection";
import { HOME_SERVICES } from "../../Logic/useServicesSection";

export default async function ServicesSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "services" });
  return (
    <section className="min-h-screen lg:h-screen bg-[#FDFAF7] flex flex-col justify-center relative overflow-hidden">
      {/* Ghost number */}
      <span
        aria-hidden
        className="absolute -top-6 right-0 text-[12rem] font-black leading-none select-none pointer-events-none"
        style={{ color: "rgba(200,105,43,0.04)" }}
      >
        02
      </span>

      <div className="mx-auto max-w-6xl px-6 w-full" style={{ paddingTop: "72px" }}>
        <ScrollReveal animation="fadeUp" className="mb-7">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9C7A62] mb-2">
            02 · Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C110A] mb-2">
            <SplitChars text={t("title")} />
          </h2>
          <p className="text-[#5C3D2A] max-w-xl text-sm">{t("subtitle")}</p>
        </ScrollReveal>

        <ScrollStagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {HOME_SERVICES.map((s) => (
            <StaggerItem key={s.key} animation="flipUp">
              <TiltCard intensity={6} className="h-full">
                <div className="bg-white rounded-xl overflow-hidden border border-[#EAD8CB] hover:border-[#C8692B] hover:shadow-lg transition-all duration-300 group h-full">
                  {s.img ? (
                    <div className="relative h-28 overflow-hidden">
                      <Image src={s.img} alt={s.key} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-[#1C110A]/20" />
                    </div>
                  ) : (
                    <div className="h-28 bg-linear-to-br from-[#FFF4EC] to-[#EAD8CB] flex items-center justify-center">
                      <span className="text-4xl">{s.icon}</span>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-[#1C110A] mb-1 text-sm group-hover:text-[#C8692B] transition-colors">
                      {t(`${s.key}.title`)}
                    </h3>
                    <p className="text-xs text-[#7A5C4A] leading-relaxed">{t(`${s.key}.desc`)}</p>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </ScrollStagger>

        <ScrollReveal animation="fadeUp">
          <Link href="/services" className="inline-flex items-center gap-2 text-[#C8692B] font-bold hover:underline text-sm">
            {t("viewAll")} →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
