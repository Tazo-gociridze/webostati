import Image from "next/image";
import { ScrollReveal, ScrollClip, SplitChars, LineReveal } from "@/components/AnimatedSection";
import { ABOUT_STUDIO_IMAGE } from "../../Logic/useAboutSection";

export default async function AboutSection() {
  return (
    <section className="py-24 bg-[#FDFAF7] overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image with curtain reveal from left */}
          <ScrollClip from="left" className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
            <Image src={ABOUT_STUDIO_IMAGE} alt="Web Studio" fill className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#1C110A]/40 to-transparent" />
            {/* Bottom label */}
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-white/60 text-xs font-mono uppercase tracking-widest">Tbilisi · Georgia</span>
            </div>
          </ScrollClip>

          {/* Text column */}
          <div>
            <ScrollReveal animation="fadeUp">
              <div className="inline-flex items-center gap-2 bg-[#FFF4EC] border border-[#EAD8CB] text-[#C8692B] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                🇬🇪 Made in Georgia
              </div>
            </ScrollReveal>

            <h2 className="text-3xl md:text-4xl font-bold text-[#1C110A] mb-2 leading-tight">
              <SplitChars text="ვებ სტუდია " delay={0.05} />
              <br />
              <SplitChars text="Webostati" className="text-[#C8692B]" delay={0.22} />
            </h2>

            <LineReveal className="mb-6 max-w-30" delay={0.55} />

            <ScrollReveal animation="fadeUp">
              <p className="text-[#5C3D2A] leading-relaxed mb-4">
                ჩვენ ვართ გამოცდილი გუნდი, რომელიც ქმნის ციფრულ პროდუქტებს გრუზინული ბიზნესებისთვის.
              </p>
              <p className="text-[#7A5C4A] leading-relaxed text-sm">
                Мы создаём сайты, которые работают — красивый дизайн, быстрая загрузка, SEO с первого дня.
              </p>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
