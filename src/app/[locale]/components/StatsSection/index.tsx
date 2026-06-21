import { getTranslations } from "next-intl/server";
import { CountUp, ScrollClip } from "@/components/AnimatedSection";
import { STATS_DATA } from "../../Logic/useStatsSection";

export default async function StatsSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "stats" });
  return (
    <section className="py-20 bg-white border-y border-[#EAD8CB] relative overflow-hidden">
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8692B 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="mx-auto max-w-6xl px-6 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#EAD8CB]">
          {STATS_DATA.map((stat, i) => (
            <ScrollClip key={stat.key} from="bottom" delay={i * 0.1} className="p-10 md:p-12">
              <CountUp value={stat.value} label={t(stat.key)} />
            </ScrollClip>
          ))}
        </div>
      </div>
    </section>
  );
}
