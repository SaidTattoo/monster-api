"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { API_BASE_URL } from "@/config/api";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="relative space-y-16">
      {/* Hero Section */}
      <section className="relative text-center space-y-8 py-20 px-4">
        {/* Líneas decorativas en los bordes */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
          <div className="absolute top-10 right-10 w-32 h-px bg-gradient-to-l from-transparent via-purple-500/50 to-transparent"></div>
          <div className="absolute bottom-10 left-10 w-32 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
          <div className="absolute bottom-10 right-10 w-32 h-px bg-gradient-to-l from-transparent via-pink-500/50 to-transparent"></div>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold text-gradient-multiverse drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
            {t("home.title")}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {t("home.subtitle")}
            <span className="block mt-2 text-cyan-400">{t("home.subtitleHighlight")}</span>
          </p>
          <div className="pt-6">
            <a
              href="/docs"
              className="group inline-block px-8 py-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 border-2 border-cyan-500/50 text-cyan-300 font-semibold rounded-lg transition-all duration-300 hover:border-cyan-400 hover:shadow-neon-cyan hover:scale-105"
            >
              <span className="flex items-center gap-2">
                {t("home.viewDocs")}
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* URL Base Section */}
      <section className="relative max-w-2xl mx-auto px-4">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 border-glow-cyan">
          <h3 className="text-lg font-semibold mb-3 text-cyan-400 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-glow-pulse"></span>
            {t("home.backendUrlTitle")}
          </h3>
          <p className="text-slate-300 text-sm mb-3">
            {t("home.backendUrlDescription")}
          </p>
          <code className="block bg-black/80 border border-cyan-500/30 px-4 py-3 rounded-lg text-cyan-400 text-sm font-mono border-glow-cyan">
            {API_BASE_URL}
          </code>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-2 gap-6 px-4">
        <div className="group relative bg-slate-900/60 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-6 transition-all duration-300 hover:border-emerald-400/50 hover:shadow-neon-emerald">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-bl-full blur-xl"></div>
          <h2 className="text-xl font-semibold mb-3 text-emerald-400 flex items-center gap-2">
            <span className="text-2xl">🦋</span>
            {t("home.creaturesTitle")}
          </h2>
          <p className="text-slate-300 text-sm mb-4 relative z-10">
            {t("home.creaturesDescription")}
          </p>
          <code className="text-xs text-emerald-400/80 font-mono bg-black/40 px-2 py-1 rounded border border-emerald-500/20">
            GET /creatures
          </code>
        </div>

        <div className="group relative bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 transition-all duration-300 hover:border-cyan-400/50 hover:shadow-neon-cyan">
          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-bl-full blur-xl"></div>
          <h2 className="text-xl font-semibold mb-3 text-cyan-400 flex items-center gap-2">
            <span className="text-2xl">🌍</span>
            {t("home.habitatsTitle")}
          </h2>
          <p className="text-slate-300 text-sm mb-4 relative z-10">
            {t("home.habitatsDescription")}
          </p>
          <code className="text-xs text-cyan-400/80 font-mono bg-black/40 px-2 py-1 rounded border border-cyan-500/20">
            GET /habitats
          </code>
        </div>
      </section>
    </main>
  );
}