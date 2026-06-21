import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollStagger, StaggerItem } from "@/components/AnimatedSection";
import { CASES_DATA, CARD_ANIMATIONS } from "../../Logic/useCaseGrid";

export default async function CaseGrid({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "cases" });
  return (
    <section className="py-10 pb-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollStagger slow className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASES_DATA.map((c, i) => (
            <StaggerItem key={c.id} animation={CARD_ANIMATIONS[i % CARD_ANIMATIONS.length]}>
              <div className="rounded-2xl overflow-hidden border border-[#EAD8CB] hover:shadow-xl transition-all duration-300 group h-full">
                <div className={`h-48 bg-linear-to-br ${c.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-white/10 text-9xl font-black select-none group-hover:scale-110 transition-transform duration-500">W</span>
                </div>
                <div className="p-6 bg-white">
                  <span className="text-xs text-[#2A8282] font-bold uppercase tracking-widest">{c.category}</span>
                  <h3 className="font-bold text-[#1C110A] text-lg mt-1 mb-3">{c.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {c.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 bg-[#FFF4EC] text-[#7A5C4A] rounded-lg font-semibold border border-[#EAD8CB]">{tag}</span>
                    ))}
                  </div>
                  <Link href="/cases" className="text-sm text-[#C8692B] font-bold hover:underline">
                    {t("viewProject")} →
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
