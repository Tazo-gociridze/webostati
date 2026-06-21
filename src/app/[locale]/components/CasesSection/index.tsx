import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ScrollReveal, ScrollClip, TiltCard, SplitChars } from "@/components/AnimatedSection";
import { HOME_CASES } from "../../Logic/useCasesSection";

export default async function CasesSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "cases" });
  return (
    <section className="min-h-screen lg:h-screen bg-white flex flex-col justify-center relative overflow-hidden">
      {/* Ghost number */}
      <span
        aria-hidden
        className="absolute -top-6 left-0 text-[12rem] font-black leading-none select-none pointer-events-none"
        style={{ color: "rgba(42,130,130,0.04)" }}
      >
        03
      </span>

      <div className="mx-auto max-w-6xl px-6 w-full" style={{ paddingTop: "72px" }}>
        <ScrollReveal animation="fadeUp" className="mb-7">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9C7A62] mb-2">
            03 · Cases
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C110A] mb-2">
            <SplitChars text={t("title")} />
          </h2>
          <p className="text-[#5C3D2A] max-w-xl text-sm">{t("subtitle")}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {HOME_CASES.map((c, i) => (
            <ScrollClip key={c.id} from="bottom" delay={i * 0.1}>
              <TiltCard intensity={6}>
                <div className="rounded-xl overflow-hidden border border-[#EAD8CB] hover:shadow-lg transition-all duration-300 group">
                  <div className={`h-40 bg-linear-to-br ${c.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="text-white/10 text-8xl font-black select-none group-hover:scale-110 transition-transform duration-500">W</span>
                  </div>
                  <div className="p-4 bg-white">
                    <span className="text-xs text-[#2A8282] font-bold uppercase tracking-widest">{c.category}</span>
                    <h3 className="font-bold text-[#1C110A] mt-1 mb-2 text-sm">{c.title}</h3>
                    <Link href="/cases" className="text-xs text-[#C8692B] font-semibold hover:underline">
                      {t("viewProject")} →
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </ScrollClip>
          ))}
        </div>

        <ScrollReveal animation="fadeUp">
          <Link href="/cases" className="inline-flex items-center gap-2 text-[#C8692B] font-bold hover:underline text-sm">
            {t("viewAll")} →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
