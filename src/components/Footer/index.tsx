import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1C110A] text-[#C4A893]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/webostati_logo_w_only_accent.png"
                alt="Webostati"
                width={150}
                height={50}
                className="h-8 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-sm leading-relaxed">{t("description")}</p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">{t("links")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-[#C8692B] transition-colors">{nav("home")}</Link></li>
              <li><Link href="/services" className="hover:text-[#C8692B] transition-colors">{nav("services")}</Link></li>
              <li><Link href="/cases" className="hover:text-[#C8692B] transition-colors">{nav("cases")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">{t("contact")}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:info@webostati.ge" className="hover:text-[#C8692B] transition-colors">info@webostati.ge</a></li>
              <li><a href="tel:+995000000000" className="hover:text-[#C8692B] transition-colors">+995 000 00 00 00</a></li>
              <li className="text-[#7A5C4A]">თბილისი, საქართველო</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2E1C10] pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-[#5C3D2A]">
          <span>© {year} webostati. {t("rights")}.</span>
          <span>Made in Georgia 🇬🇪</span>
        </div>
      </div>
    </footer>
  );
}
