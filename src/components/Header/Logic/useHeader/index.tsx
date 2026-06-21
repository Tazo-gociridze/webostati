"use client";
import { useState } from "react";
import { useParams } from "next/navigation";

export function useHeader() {
  const params = useParams();
  const locale = (params?.locale as string) ?? "ka";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen,   setLangOpen]   = useState(false);

  const toggleMobile = () => setMobileOpen((v) => !v);
  const closeMobile  = () => setMobileOpen(false);
  const toggleLang   = () => setLangOpen((v) => !v);
  const closeLang    = () => setLangOpen(false);

  const switchLocale = (newLocale: string) => {
    const currentPath = window.location.pathname;
    const pathWithoutLocale = currentPath.replace(/^\/(ka|ru|en)/, "") || "/";
    window.location.href = `/${newLocale}${pathWithoutLocale}`;
  };

  return { locale, mobileOpen, toggleMobile, closeMobile, langOpen, toggleLang, closeLang, switchLocale };
}
