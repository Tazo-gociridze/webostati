import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ScrollStagger, StaggerItem } from "@/components/AnimatedSection";
import { ALL_SERVICES } from "../../Logic/useServiceCards";

export default async function ServiceCards({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "services" });
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {ALL_SERVICES.map((s, i) => (
            <StaggerItem key={s.key} animation={i % 2 === 0 ? "slideLeft" : "slideRight"}>
              <div className="rounded-2xl border border-[#EAD8CB] overflow-hidden hover:shadow-lg transition-shadow group">
                {s.img ? (
                  <div className="relative h-44 overflow-hidden">
                    <Image src={s.img} alt={s.key} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-[#1C110A]/30" />
                    <span className="absolute top-4 left-4 text-3xl">{s.icon}</span>
                  </div>
                ) : (
                  <div className="h-44 flex items-center justify-center" style={{ background: `${s.accent}18` }}>
                    <span className="text-6xl">{s.icon}</span>
                  </div>
                )}
                <div className="p-7 bg-white">
                  <h3 className="text-xl font-bold mb-3" style={{ color: s.accent }}>
                    {t(`${s.key}.title`)}
                  </h3>
                  <p className="text-[#5C3D2A] leading-relaxed">{t(`${s.key}.desc`)}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
