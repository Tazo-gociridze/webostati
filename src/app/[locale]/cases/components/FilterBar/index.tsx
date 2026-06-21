import { getTranslations } from "next-intl/server";
import { ScrollReveal } from "@/components/AnimatedSection";
import { FILTER_TABS } from "../../Logic/useFilterBar";

export default async function FilterBar({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "casesPage.filter" });
  return (
    <ScrollReveal animation="slideRight" className="flex flex-wrap gap-2 justify-center pt-14 px-6">
      {FILTER_TABS.map((f, i) => (
        <span
          key={f}
          className={`px-4 py-1.5 rounded-full text-sm font-bold border transition-colors ${
            i === 0
              ? "bg-[#C8692B] text-white border-[#C8692B]"
              : "border-[#EAD8CB] text-[#7A5C4A]"
          }`}
        >
          {t(f)}
        </span>
      ))}
    </ScrollReveal>
  );
}
