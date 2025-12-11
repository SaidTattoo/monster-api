"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

export const Header = () => {
  const { t } = useLanguage();

  return (
    <header className="mb-12 flex items-center justify-between border-b border-cyan-500/20 pb-6">
      <a href="/" className="text-2xl font-bold text-gradient-multiverse hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300">
        Multiverse Creatures API
      </a>
      <nav className="flex items-center gap-6">
        <div className="flex items-center gap-6 text-sm">
          <a href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors relative group">
            {t("common.home")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </a>
          <a href="/docs" className="text-cyan-400 hover:text-cyan-300 transition-colors relative group">
            {t("common.docs")}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>
        <LanguageSelector />
      </nav>
    </header>
  );
};

