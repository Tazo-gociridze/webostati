import { getTranslations } from "next-intl/server";
import { ScrollReveal, ScrollClip, SplitChars } from "@/components/AnimatedSection";
import { CTA_EMAIL } from "../../Logic/useCTASection";

export default async function CTASection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  return (
    <section id="contact" className="py-28 bg-linear-to-br from-[#C8692B] to-[#8B3A1C] relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-125 h-125 bg-white/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2A8282]/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4855A]/10 rounded-full blur-2xl" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="mx-auto max-w-3xl px-6 text-center relative">
        <ScrollReveal animation="fadeUp">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-white/50 mb-6">
            Let&apos;s work together
          </p>
        </ScrollReveal>

        <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
          <SplitChars text={t("title")} delay={0.05} />
        </h2>

        <ScrollReveal animation="blurIn">
          <p className="text-orange-100/80 mb-10 max-w-md mx-auto text-lg leading-relaxed">
            {t("subtitle")}
          </p>
        </ScrollReveal>

        <ScrollClip from="bottom" delay={0.2}>
          <a
            href={`mailto:${CTA_EMAIL}`}
            className="inline-flex items-center gap-3 bg-white text-[#C8692B] font-bold px-10 py-4 rounded-xl hover:bg-orange-50 transition-all shadow-2xl text-lg group"
          >
            {t("button")}
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
        </ScrollClip>
      </div>
    </section>
  );
}
