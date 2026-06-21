import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SlideDown, SplitWords, BlurReveal, FadeUp } from "@/components/AnimatedSection";
import { HeroFloating, CodeEditor } from "@/components/HeroDecoration";
import { HERO_BACKGROUND } from "../../Logic/useHeroSection";
import { GradientDot, GradientHighlight } from "./components/GradientTitle";

const TECH_TAGS = ["Next.js", "React", "TypeScript", "SEO", "UI/UX"] as const;

export default async function HeroSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "hero" });
  return (
    <section
      className="relative h-screen flex items-center overflow-hidden"
      style={HERO_BACKGROUND}
    >
      <HeroFloating />

      <div className="mx-auto max-w-6xl px-6 pt-28 pb-16 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ── Text column ── */}
          <div className="relative">

            {/* Eyebrow: animated dot · mono text · fading line */}
            <SlideDown delay={0.05}>
              <div className="flex items-center gap-3 mb-8">
                <GradientDot />
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#7A5C4A]">
                  {t("badge")}
                </span>
                <div className="h-px flex-1 max-w-[56px] bg-gradient-to-r from-[#C8692B]/50 to-transparent" />
              </div>
            </SlideDown>

            {/* Heading */}
            <h1 className="relative mb-5">
              {/* Ghost watermark */}
              <span
                aria-hidden
                className="absolute -top-5 -left-1 text-[8rem] font-black leading-none select-none pointer-events-none"
                style={{ color: "rgba(200,105,43,0.06)" }}
              >
                01
              </span>

              <div className="text-5xl md:text-6xl font-black leading-[1.2] relative">
                {/* Line 1: dark */}
                <SplitWords
                  text={t("title")}
                  className="text-[#1C110A] block"
                  delay={0.2}
                />

                {/* Line 2: animated gradient */}
                <GradientHighlight text={t("titleHighlight")} />
              </div>
            </h1>

            {/* Separator */}
            <FadeUp delay={0.62}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-px bg-[#C8692B]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#9C7A62]">
                  Web&nbsp;·&nbsp;Studio&nbsp;·&nbsp;Georgia
                </span>
              </div>
            </FadeUp>

            {/* Subtitle */}
            <BlurReveal delay={0.72}>
              <p className="text-[#5C3D2A] leading-relaxed mb-7 pl-4 border-l-2 border-[#C8692B]/25 text-base">
                {t("subtitle")}
              </p>
            </BlurReveal>

            {/* Tech stack tags */}
            <FadeUp delay={0.85}>
              <div className="flex flex-wrap gap-2 mb-9">
                {TECH_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white/80 border border-[#EAD8CB] text-[#5C3D2A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>

            {/* CTAs */}
            <FadeUp delay={1.0}>
              <div className="flex flex-wrap gap-4 items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#C8692B] text-white font-bold px-7 py-3.5 rounded-xl hover:bg-[#A3521E] transition-all shadow-lg shadow-[#C8692B]/25 group"
                >
                  {t("cta")}
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </a>
                <Link
                  href="/cases"
                  className="text-sm font-semibold text-[#1C110A]/60 hover:text-[#C8692B] transition-colors underline-offset-4 hover:underline"
                >
                  {t("ctaSecondary")} →
                </Link>
              </div>
            </FadeUp>
          </div>

          {/* ── Code editor ── */}
          <div className="hidden lg:block">
            <CodeEditor />
          </div>
        </div>
      </div>
    </section>
  );
}
