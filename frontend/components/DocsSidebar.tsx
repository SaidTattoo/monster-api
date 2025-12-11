"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Section {
  id: string;
  labelKey: string;
}

const sections: Section[] = [
  { id: "introduction", labelKey: "docs.sidebar.introduction" },
  { id: "base-url", labelKey: "docs.sidebar.baseUrl" },
  { id: "endpoints", labelKey: "docs.sidebar.endpoints" },
  { id: "advanced-search", labelKey: "docs.sidebar.advancedSearch" },
  { id: "response-schema", labelKey: "docs.sidebar.responseSchema" },
  { id: "simulation-timeline", labelKey: "docs.sidebar.simulationTimeline" },
  { id: "teams", labelKey: "docs.sidebar.teams" },
  { id: "quickstart", labelKey: "docs.sidebar.quickstart" },
  { id: "common-errors", labelKey: "docs.sidebar.commonErrors" },
  { id: "playground", labelKey: "docs.sidebar.playground" },
  { id: "examples", labelKey: "docs.sidebar.examples" },
];

export const DocsSidebar = () => {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("introduction");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset para activar antes

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset para el header fijo
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-slate-900/95 backdrop-blur-sm border-r border-cyan-500/20 overflow-y-auto z-40">
      <div className="p-6">
        <h2 className="text-xl font-bold text-cyan-400 mb-6">
          {t("docs.sidebar.title")}
        </h2>
        <nav className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
                activeSection === section.id
                  ? "bg-cyan-500/20 text-cyan-300 border-l-2 border-cyan-400"
                  : "text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50"
              }`}
            >
              {t(section.labelKey)}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

