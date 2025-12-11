"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="mt-20 pt-8 border-t border-cyan-500/20 text-xs text-slate-400 text-center">
      <p className="flex items-center justify-center gap-2">
        <span>{t("common.madeWith")}</span>
        <span className="text-cyan-400">TypeScript</span>
        <span>&</span>
        <span className="text-purple-400">Next.js</span>
        <span>·</span>
        <span>{t("common.apiForDevelopers")}</span>
      </p>
    </footer>
  );
};

