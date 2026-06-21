"use client";

import { useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useHeader } from "./Logic/useHeader";

const LOCALE_FLAG_SRC: Record<string, string> = {
  ka: "/flags/ge.svg",
  ru: "/flags/ru.svg",
  en: "/flags/en.svg",
};
const LOCALES = ["ka", "ru", "en"] as const;

export default function Header() {
  const t = useTranslations("nav");
  const { locale, mobileOpen, toggleMobile, closeMobile, langOpen, toggleLang, closeLang, switchLocale } = useHeader();
  const langRef = useRef<HTMLDivElement>(null);

  // Close language dropdown on outside click
  useEffect(() => {
    if (!langOpen) return;
    function handle(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) closeLang();
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [langOpen, closeLang]);

  const navLinks = [
    { href: "/" as const,         label: t("home")     },
    { href: "/services" as const, label: t("services") },
    { href: "/cases" as const,    label: t("cases")    },
  ];

  return (
    <header className="fixed top-5 inset-x-0 z-50 max-md:px-4">
      <div className="mx-auto max-w-6xl">

        {/* Animated iridescent border */}
        <motion.div
          className="rounded-2xl p-px"
          animate={{
            background: [
              "linear-gradient(120deg, rgba(200,105,43,0.85), rgba(212,133,90,0.4), rgba(42,130,130,0.7), rgba(200,105,43,0.85))",
              "linear-gradient(120deg, rgba(42,130,130,0.85), rgba(200,105,43,0.4), rgba(212,133,90,0.7), rgba(42,130,130,0.85))",
              "linear-gradient(120deg, rgba(212,133,90,0.85), rgba(42,130,130,0.4), rgba(200,105,43,0.7), rgba(212,133,90,0.85))",
              "linear-gradient(120deg, rgba(200,105,43,0.85), rgba(212,133,90,0.4), rgba(42,130,130,0.7), rgba(200,105,43,0.85))",
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(200,105,43,0.12)" }}
        >
          {/* Inner pill */}
          <div
            className="rounded-[15px] px-6 py-3 flex items-center justify-between gap-6 relative"
            style={{
              background: "rgba(253,250,247,0.95)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Decorative: slow drifting gradient glow */}
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-[15px] overflow-hidden"
              animate={{
                background: [
                  "radial-gradient(ellipse 40% 100% at 0% 50%, rgba(200,105,43,0.08) 0%, transparent 100%)",
                  "radial-gradient(ellipse 40% 100% at 100% 50%, rgba(42,130,130,0.08) 0%, transparent 100%)",
                  "radial-gradient(ellipse 40% 100% at 0% 50%, rgba(200,105,43,0.08) 0%, transparent 100%)",
                ],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Decorative: periodic shimmer sweep */}
            <div className="absolute inset-0 pointer-events-none rounded-[15px] overflow-hidden">
              <motion.div
                className="absolute inset-y-0 w-1/3"
                animate={{ x: ["-100%", "400%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.13), transparent)",
                }}
              />
            </div>

            {/* Logo + thin separator */}
            <div className="flex items-center gap-4 shrink-0 relative z-10">
              <Link href="/" className="block">
                <Image
                  src="/webostati_logo_big_w_plain.svg"
                  alt="Webostati"
                  width={200}
                  height={66}
                  priority
                  className="h-16 w-auto"
                />
              </Link>
              {/* Decorative: two thin lines */}
              <div className="hidden md:flex flex-col gap-1">
                <motion.div
                  className="h-px w-5 rounded-full bg-[#C8692B]"
                  animate={{ width: ["20px", "12px", "20px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="h-px w-3 rounded-full bg-[#2A8282]"
                  animate={{ width: ["12px", "20px", "12px"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center flex-1 justify-center relative z-10">
              {navLinks.map((link, i) => (
                <div key={link.href} className="flex items-center">
                  {i > 0 && (
                    <span className="mx-3 text-[#D4C4B8] text-[10px] select-none">·</span>
                  )}
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-[#5C3D2A] hover:text-[#C8692B] transition-colors relative group px-0.5"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C8692B] rounded-full group-hover:w-full transition-all duration-300" />
                  </Link>
                </div>
              ))}
            </nav>

            {/* Desktop right */}
            <div className="hidden md:flex items-center gap-3 shrink-0 relative z-10">

              {/* Language dropdown */}
              <div className="relative" ref={langRef}>
                <button
                  onClick={toggleLang}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF4EC] border border-[#EAD8CB] text-[#5C3D2A] text-xs font-bold hover:border-[#C8692B] transition-colors group"
                >
                  <Image src={LOCALE_FLAG_SRC[locale]} alt={locale} width={18} height={18} className="rounded-sm object-cover" />
                  <motion.svg
                    width="10" height="6" viewBox="0 0 10 6" fill="none"
                    animate={{ rotate: langOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-[#9C7A62] group-hover:text-[#C8692B] transition-colors"
                  >
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0,  scale: 1    }}
                      exit={{    opacity: 0, y: -6, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-full right-0 mt-2 rounded-xl border border-[#EAD8CB] overflow-hidden"
                      style={{
                        background: "rgba(253,250,247,0.98)",
                        backdropFilter: "blur(20px)",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.09)",
                      }}
                    >
                      {LOCALES.filter((l) => l !== locale).map((loc) => (
                        <button
                          key={loc}
                          onClick={() => { switchLocale(loc); closeLang(); }}
                          className="w-full flex items-center justify-center px-3 py-2.5 hover:bg-[#FFF4EC] transition-colors"
                        >
                          <Image src={LOCALE_FLAG_SRC[loc]} alt={loc} width={22} height={22} className="rounded-sm object-cover" />
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className="bg-[#C8692B] text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-[#A3521E] transition-colors whitespace-nowrap"
              >
                {t("contact")} →
              </a>
            </div>

            {/* Mobile burger */}
            <button
              className="md:hidden p-1.5 text-[#5C3D2A] rounded-xl hover:bg-[#FFF4EC] transition-colors relative z-10"
              onClick={toggleMobile}
              aria-label="Menu"
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                <motion.rect width="20" height="2" rx="1" fill="currentColor"
                  animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ originX: "10px", originY: "1px" }}
                />
                <motion.rect y="6" width="20" height="2" rx="1" fill="currentColor"
                  animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                />
                <motion.rect y="12" width="20" height="2" rx="1" fill="currentColor"
                  animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ originX: "10px", originY: "13px" }}
                />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0,  scale: 1    }}
              exit={{    opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-2 rounded-2xl border border-[#EAD8CB] overflow-hidden"
              style={{
                background: "rgba(253,250,247,0.98)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <nav className="flex flex-col p-3 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    className="text-sm font-semibold text-[#5C3D2A] hover:text-[#C8692B] hover:bg-[#FFF4EC] px-3 py-2.5 rounded-xl transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-2 border-t border-[#EAD8CB]">
                <div className="flex gap-1">
                  {LOCALES.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { switchLocale(loc); closeMobile(); }}
                      className={`p-1.5 rounded-lg border cursor-pointer transition-all ${
                        locale === loc
                          ? "bg-[#C8692B]/10 border-[#C8692B]"
                          : "border-[#EAD8CB] hover:border-[#C8692B]"
                      }`}
                    >
                      <Image src={LOCALE_FLAG_SRC[loc]} alt={loc} width={22} height={22} className="rounded-sm object-cover" />
                    </button>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={closeMobile}
                  className="bg-[#C8692B] text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-[#A3521E] transition-colors"
                >
                  {t("contact")} →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  );
}
