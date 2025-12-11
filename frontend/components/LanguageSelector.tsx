"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const languages = [
  { code: "es" as const, name: "Español", flag: "🇪🇸" },
  { code: "en" as const, name: "English", flag: "🇬🇧" },
  { code: "it" as const, name: "Italiano", flag: "🇮🇹" },
  { code: "fr" as const, name: "Français", flag: "🇫🇷" },
];

export const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as "es" | "en" | "it" | "fr")}
        className="bg-black/60 border border-cyan-500/30 rounded-lg px-3 py-1.5 text-cyan-300 text-sm font-medium focus:outline-none focus:border-cyan-400 focus:shadow-glow-cyan transition-all appearance-none cursor-pointer pr-8"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="bg-slate-900">
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

