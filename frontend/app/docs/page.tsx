"use client";

import { CodeBlock } from "@/components/CodeBlock";
import { EndpointCard } from "@/components/EndpointCard";
import { DocsPlayground } from "@/components/DocsPlayground";
import { DocsSidebar } from "@/components/DocsSidebar";
import { useLanguage } from "@/contexts/LanguageContext";
import { API_BASE_URL } from "@/config/api";

export default function DocsPage() {
  const { t } = useLanguage();

  return (
    <>
      <DocsSidebar />
      <main className="space-y-12 relative lg:ml-64">
      {/* Hero de la página de docs */}
      <section id="introduction" className="text-center py-8 border-b border-cyan-500/20 pb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gradient-multiverse mb-4 drop-shadow-[0_0_20px_rgba(34,211,238,0.4)]">
          {t("docs.title")}
        </h1>
        <p className="text-lg text-cyan-300/80 max-w-2xl mx-auto">
          {t("docs.subtitle")}
        </p>
      </section>

      <section className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-cyan-400">{t("docs.introduction.title")}</h2>
        </div>
        <div className="space-y-4 text-slate-200 bg-slate-900/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6">
          <p>
            {t("docs.introduction.p1")}
          </p>
          <p>
            {t("docs.introduction.p2")}
          </p>
          <p>
            {t("docs.introduction.p3")}
          </p>
        </div>
      </section>

      <section id="base-url" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-emerald-400">{t("docs.baseUrl.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6">
          <p className="text-slate-300 mb-4">
            {t("docs.baseUrl.description")}
          </p>
          <CodeBlock language="text">{API_BASE_URL}</CodeBlock>
        </div>
      </section>

      <section id="endpoints" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-purple-400 to-pink-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-purple-400">{t("docs.endpoints.title")}</h2>
        </div>
        <p className="text-slate-300 mb-6">
          {t("docs.endpoints.description")}
        </p>
        <div className="grid gap-3">
          <EndpointCard
            method="GET"
            path="/creatures"
            description={t("docs.endpoints.creaturesList")}
          />
          <EndpointCard
            method="GET"
            path="/creatures/:id"
            description={t("docs.endpoints.creatureDetail")}
          />
          <EndpointCard
            method="GET"
            path="/habitats"
            description={t("docs.endpoints.habitatsList")}
          />
          <EndpointCard
            method="GET"
            path="/habitats/:id"
            description={t("docs.endpoints.habitatDetail")}
          />
          <EndpointCard
            method="GET"
            path="/search/creatures"
            description={t("docs.endpoints.searchCreatures")}
          />
          <EndpointCard
            method="GET"
            path="/teams"
            description={t("docs.endpoints.teamsList")}
          />
          <EndpointCard
            method="GET"
            path="/teams/:id"
            description={t("docs.endpoints.teamDetail")}
          />
          <EndpointCard
            method="POST"
            path="/simulate"
            description={t("docs.endpoints.simulate")}
          />
        </div>
      </section>

      {/* Advanced Search Section */}
      <section id="advanced-search" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-orange-400 to-pink-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-orange-400">{t("docs.advancedSearch.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-orange-500/20 rounded-xl p-6 space-y-4">
          <p className="text-slate-300">
            {t("docs.advancedSearch.description")}
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-orange-300 mb-3">
                {t("docs.advancedSearch.parameters.title")}
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <code className="text-cyan-400 font-mono">q</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.q")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">rarity</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.rarity")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">size</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.size")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">diet</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.diet")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">habitatSlug</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.habitatSlug")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">sortBy</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.sortBy")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">order</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.order")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">page</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.page")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">pageSize</code>
                    <span className="ml-2">{t("docs.advancedSearch.parameters.pageSize")}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-orange-300 mb-3">
                {t("docs.advancedSearch.examples.title")}
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-400 mb-1">{t("docs.advancedSearch.examples.example1")}</p>
                  <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?q=luna"`}
                  </CodeBlock>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">{t("docs.advancedSearch.examples.example2")}</p>
                  <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?rarity=rare,legendary&habitatSlug=forest-aurora"`}
                  </CodeBlock>
                </div>
                <div>
                  <p className="text-slate-400 mb-1">{t("docs.advancedSearch.examples.example3")}</p>
                  <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?size=small&diet=herbivore&sortBy=basePopulation&order=desc"`}
                  </CodeBlock>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Schema Section */}
      <section id="response-schema" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-indigo-400 to-cyan-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-indigo-400">{t("docs.responseSchema.title")}</h2>
        </div>
        <p className="text-slate-300 mb-6">
          {t("docs.responseSchema.description")}
        </p>

        <div className="space-y-6">
          {/* GET /creatures */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              {t("docs.responseSchema.creaturesList")}
            </h3>
            <CodeBlock language="json">
{`{
  "data": [
    {
      "id": "clx123...",
      "name": "Lunamoth",
      "rarity": "uncommon",
      "size": "small",
      "diet": "herbivore",
      "imageUrl": "/images/creatures/lunamoth.png",
      "habitatId": "clx456...",
      "basePopulation": 150,
      "habitat": {
        "id": "clx456...",
        "slug": "forest-aurora",
        "name": "Bosque de Aurora",
        "climate": "temperate"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 4,
    "totalPages": 1
  }
}`}
            </CodeBlock>
          </div>

          {/* GET /creatures/:id */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              {t("docs.responseSchema.creatureDetail")}
            </h3>
            <CodeBlock language="json">
{`{
  "id": "clx123...",
  "name": "Lunamoth",
  "rarity": "uncommon",
  "size": "small",
  "diet": "herbivore",
  "imageUrl": "/images/creatures/lunamoth.png",
  "habitatId": "clx456...",
  "basePopulation": 150,
  "habitat": {
    "id": "clx456...",
    "slug": "forest-aurora",
    "name": "Bosque de Aurora",
    "climate": "temperate",
    "seed": "aurora-123",
    "currentStep": 0
  }
}`}
            </CodeBlock>
          </div>

          {/* GET /habitats */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              {t("docs.responseSchema.habitatsList")}
            </h3>
            <CodeBlock language="json">
{`[
  {
    "id": "clx456...",
    "slug": "forest-aurora",
    "name": "Bosque de Aurora",
    "climate": "temperate",
    "seed": "aurora-123",
    "currentStep": 0
  },
  {
    "id": "clx789...",
    "slug": "crimson-dunes",
    "name": "Dunas Carmesí",
    "climate": "desert",
    "seed": "crimson-77",
    "currentStep": 0
  }
]`}
            </CodeBlock>
          </div>

          {/* GET /habitats/:id */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              {t("docs.responseSchema.habitatDetail")}
            </h3>
            <CodeBlock language="json">
{`{
  "id": "clx456...",
  "slug": "forest-aurora",
  "name": "Bosque de Aurora",
  "climate": "temperate",
  "seed": "aurora-123",
  "currentStep": 0,
  "creatures": [
    {
      "id": "clx123...",
      "name": "Lunamoth",
      "rarity": "uncommon",
      "size": "small",
      "diet": "herbivore",
      "habitatId": "clx456...",
      "basePopulation": 150
    },
    {
      "id": "clx124...",
      "name": "Gloomfang",
      "rarity": "rare",
      "size": "medium",
      "diet": "carnivore",
      "imageUrl": "/images/creatures/gloomfang.png",
      "habitatId": "clx456...",
      "basePopulation": 25
    }
  ]
}`}
            </CodeBlock>
          </div>

          {/* GET /search/creatures */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              GET /search/creatures
            </h3>
            <CodeBlock language="json">
{`{
  "data": [
    {
      "id": "clx123...",
      "name": "Lunamoth",
      "rarity": "uncommon",
      "size": "small",
      "diet": "herbivore",
      "imageUrl": "/images/creatures/lunamoth.png",
      "habitatId": "clx456...",
      "basePopulation": 150,
      "habitat": {
        "id": "clx456...",
        "slug": "forest-aurora",
        "name": "Bosque de Aurora",
        "climate": "temperate"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 1,
    "totalPages": 1
  }
}`}
            </CodeBlock>
            <p className="text-slate-400 text-xs mt-3">
              {t("docs.responseSchema.searchNote")}
            </p>
          </div>

          {/* GET /teams */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              GET /teams
            </h3>
            <CodeBlock language="json">
{`[
  {
    "id": "clx789...",
    "name": "Aurora Scouts",
    "description": "Equipo de exploración especializado en el Bosque de Aurora",
    "focus": "exploration",
    "creatures": [
      {
        "id": "clx111...",
        "role": "scout",
        "creature": {
          "id": "clx123...",
          "name": "Lunamoth",
          "rarity": "uncommon",
          "size": "small",
          "diet": "herbivore",
          "imageUrl": "/images/creatures/lunamoth.png"
        }
      },
      {
        "id": "clx112...",
        "role": "support",
        "creature": {
          "id": "clx124...",
          "name": "Mossling",
          "rarity": "common",
          "size": "tiny",
          "diet": "herbivore",
          "imageUrl": "/images/creatures/mossling.png"
        }
      }
    ]
  }
]`}
            </CodeBlock>
          </div>

          {/* GET /teams/:id */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              GET /teams/:id
            </h3>
            <CodeBlock language="json">
{`{
  "id": "clx789...",
  "name": "Aurora Scouts",
  "description": "Equipo de exploración especializado en el Bosque de Aurora",
  "focus": "exploration",
  "creatures": [
    {
      "id": "clx111...",
      "role": "scout",
      "creature": {
        "id": "clx123...",
        "name": "Lunamoth",
        "rarity": "uncommon",
        "size": "small",
        "diet": "herbivore",
        "imageUrl": "/images/creatures/lunamoth.png",
        "habitat": {
          "id": "clx456...",
          "slug": "forest-aurora",
          "name": "Bosque de Aurora",
          "climate": "temperate"
        }
      }
    }
  ]
}`}
            </CodeBlock>
          </div>

          {/* POST /simulate */}
          <div className="bg-slate-900/40 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-indigo-300 mb-4">
              POST /simulate
            </h3>
            <CodeBlock language="json">
{`{
  "event": {
    "type": "DROUGHT",
    "intensity": 7,
    "steps": 3
  },
  "steps": [
    {
      "step": 0,
      "description": "Initial state: All habitats and creatures are in their normal conditions.",
      "habitats": [
        {
          "id": "clx456...",
          "name": "Bosque de Aurora",
          "climate": "temperate",
          "impactScore": 0,
          "description": "Bosque de Aurora is in normal condition."
        }
      ],
      "creatures": [
        {
          "id": "clx123...",
          "name": "Lunamoth",
          "rarity": "uncommon",
          "size": "small",
          "habitatName": "Bosque de Aurora",
          "impactScore": 0,
          "description": "Lunamoth is in normal condition."
        }
      ]
    },
    {
      "step": 1,
      "description": "Drought begins to spread across the multiverse. Herbivore populations start to decline as vegetation becomes scarce.",
      "habitats": [
        {
          "id": "clx456...",
          "name": "Bosque de Aurora",
          "climate": "temperate",
          "impactScore": 9,
          "description": "Bosque de Aurora starts showing signs of reduced water availability."
        }
      ],
      "creatures": [
        {
          "id": "clx123...",
          "name": "Lunamoth",
          "rarity": "uncommon",
          "size": "small",
          "habitatName": "Bosque de Aurora",
          "impactScore": 14,
          "description": "Lunamoth begins to struggle with reduced vegetation."
        }
      ]
    },
    {
      "step": 3,
      "description": "Drought reaches its peak intensity. 1 habitat suffers severe impacts, especially those with arid or desert climates. Herbivores are the most vulnerable.",
      "habitats": [
        {
          "id": "clx456...",
          "name": "Bosque de Aurora",
          "climate": "temperate",
          "impactScore": 28,
          "description": "Bosque de Aurora is moderately affected by drought, with reduced water availability."
        }
      ],
      "creatures": [
        {
          "id": "clx123...",
          "name": "Lunamoth",
          "rarity": "uncommon",
          "size": "small",
          "habitatName": "Bosque de Aurora",
          "impactScore": 42,
          "description": "Lunamoth suffers from lack of vegetation. Population may decline significantly."
        }
      ]
    }
  ]
}`}
            </CodeBlock>
          </div>
        </div>
      </section>

      {/* Simulation Timeline Section */}
      <section id="simulation-timeline" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-violet-400 to-purple-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-violet-400">{t("docs.simulationTimeline.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-violet-500/20 rounded-xl p-6 space-y-4">
          <p className="text-slate-300">
            {t("docs.simulationTimeline.description")}
          </p>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-violet-300 mb-3">
                {t("docs.simulationTimeline.parameters.title")}
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div>
                  <code className="text-cyan-400 font-mono">type</code>
                  <span className="ml-2">{t("docs.simulationTimeline.parameters.type")}</span>
                </div>
                <div>
                  <code className="text-cyan-400 font-mono">intensity</code>
                  <span className="ml-2">{t("docs.simulationTimeline.parameters.intensity")}</span>
                </div>
                <div>
                  <code className="text-cyan-400 font-mono">steps</code>
                  <span className="ml-2">{t("docs.simulationTimeline.parameters.steps")}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-violet-300 mb-3">
                {t("docs.simulationTimeline.response.title")}
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div>
                  <code className="text-cyan-400 font-mono">event</code>
                  <span className="ml-2">{t("docs.simulationTimeline.response.event")}</span>
                </div>
                <div>
                  <code className="text-cyan-400 font-mono">steps[]</code>
                  <span className="ml-2">{t("docs.simulationTimeline.response.steps")}</span>
                </div>
                <div className="ml-4 space-y-1">
                  <div>
                    <code className="text-cyan-400 font-mono">step</code>
                    <span className="ml-2">{t("docs.simulationTimeline.response.step")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">description</code>
                    <span className="ml-2">{t("docs.simulationTimeline.response.description")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">habitats[]</code>
                    <span className="ml-2">{t("docs.simulationTimeline.response.habitats")}</span>
                  </div>
                  <div>
                    <code className="text-cyan-400 font-mono">creatures[]</code>
                    <span className="ml-2">{t("docs.simulationTimeline.response.creatures")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section id="teams" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-amber-400">{t("docs.teams.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-amber-500/20 rounded-xl p-6 space-y-4">
          <p className="text-slate-300">
            {t("docs.teams.description")}
          </p>
          <p className="text-slate-300">
            {t("docs.teams.useCase")}
          </p>
        </div>
      </section>

      {/* Quickstart Section */}
      <section id="quickstart" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-pink-400 to-cyan-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-pink-400">{t("docs.quickstart.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-pink-500/20 rounded-xl p-6 space-y-6">
          <p className="text-slate-300">
            {t("docs.quickstart.description")}
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-pink-300 mb-3 flex items-center gap-2">
                <span className="text-xl">🌐</span>
                1. {t("docs.quickstart.step1.title")}
              </h3>
              <p className="text-slate-300 text-sm mb-2">
                {t("docs.quickstart.step1.description")}
              </p>
              <CodeBlock language="text">{API_BASE_URL}</CodeBlock>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-pink-300 mb-3 flex items-center gap-2">
                <span className="text-xl">🚀</span>
                2. {t("docs.quickstart.step2.title")}
              </h3>
              <p className="text-slate-300 text-sm mb-3">
                {t("docs.quickstart.step2.description")}
              </p>
              <CodeBlock language="bash">
{`curl ${API_BASE_URL}/creatures`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-pink-300 mb-3 flex items-center gap-2">
                <span className="text-xl">🔍</span>
                3. {t("docs.quickstart.step3.title")}
              </h3>
              <p className="text-slate-300 text-sm">
                {t("docs.quickstart.step3.description")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Errores comunes Section */}
      <section className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-orange-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-yellow-400">{t("docs.commonErrors.title")}</h2>
        </div>
        <div className="bg-slate-900/40 backdrop-blur-sm border border-yellow-500/20 rounded-xl p-6 space-y-6">
          <p className="text-slate-300">
            {t("docs.commonErrors.description")}
          </p>

          <div className="space-y-5">
            <div className="border-l-2 border-yellow-500/50 pl-4 space-y-2">
              <h3 className="text-base font-semibold text-yellow-300">
                ❓ {t("docs.commonErrors.error1.question")}
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-yellow-400">Solución:</strong> {t("docs.commonErrors.error1.solution")}
              </p>
            </div>

            <div className="border-l-2 border-yellow-500/50 pl-4 space-y-2">
              <h3 className="text-base font-semibold text-yellow-300">
                ❓ {t("docs.commonErrors.error2.question")}
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-yellow-400">Solución:</strong> {t("docs.commonErrors.error2.solution")}
              </p>
            </div>

            <div className="border-l-2 border-yellow-500/50 pl-4 space-y-2">
              <h3 className="text-base font-semibold text-yellow-300">
                ❓ {t("docs.commonErrors.error3.question")}
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-yellow-400">Solución:</strong> {t("docs.commonErrors.error3.solution")}
              </p>
              <ul className="text-slate-300 text-sm list-disc list-inside ml-4 space-y-1">
                <li>{t("docs.commonErrors.error3.solutionList1")}</li>
                <li>{t("docs.commonErrors.error3.solutionList2")}</li>
                <li>{t("docs.commonErrors.error3.solutionList3")}</li>
              </ul>
            </div>

            <div className="border-l-2 border-yellow-500/50 pl-4 space-y-2">
              <h3 className="text-base font-semibold text-yellow-300">
                ❓ {t("docs.commonErrors.error4.question")}
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-yellow-400">Solución:</strong> {t("docs.commonErrors.error4.solution")}
              </p>
            </div>

            <div className="border-l-2 border-yellow-500/50 pl-4 space-y-2">
              <h3 className="text-base font-semibold text-yellow-300">
                ❓ {t("docs.commonErrors.error5.question")}
              </h3>
              <p className="text-slate-300 text-sm">
                <strong className="text-yellow-400">Solución:</strong> {t("docs.commonErrors.error5.solution")}
              </p>
              <ul className="text-slate-300 text-sm list-disc list-inside ml-4 space-y-1">
                <li>{t("docs.commonErrors.error5.solutionList1")}</li>
                <li>{t("docs.commonErrors.error5.solutionList2")}</li>
                <li>{t("docs.commonErrors.error5.solutionList3")}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section id="playground" className="space-y-4 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-emerald-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-emerald-400">{t("docs.playground.title")}</h2>
        </div>
        <p className="text-slate-300 mb-6">
          {t("docs.playground.description")}
        </p>
        <DocsPlayground />
      </section>

      <section id="examples" className="space-y-8 relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 via-purple-400 to-emerald-400 rounded-full"></div>
          <h2 className="text-3xl font-bold text-gradient-multiverse">{t("docs.examples.title")}</h2>
        </div>
        
        <div className="space-y-6">
          <div className="bg-slate-900/40 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              {t("docs.examples.curl.title")}
            </h3>
          <p className="text-slate-300 text-sm">
            {t("docs.examples.curl.description")}
          </p>
          
          <div className="space-y-3">
            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.getAllCreatures")}</p>
              <CodeBlock language="bash">
{`curl ${API_BASE_URL}/creatures`}
              </CodeBlock>
            </div>
            
            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.getCreatureById")}</p>
              <CodeBlock language="bash">
{`curl ${API_BASE_URL}/creatures/1`}
              </CodeBlock>
            </div>
            
            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.getAllHabitats")}</p>
              <CodeBlock language="bash">
{`curl ${API_BASE_URL}/habitats`}
              </CodeBlock>
            </div>
            
            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.getHabitatById")}</p>
              <CodeBlock language="bash">
{`curl ${API_BASE_URL}/habitats/1`}
              </CodeBlock>
            </div>

            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.searchByName")}</p>
              <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?q=luna"`}
              </CodeBlock>
            </div>

            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.searchByFilters")}</p>
              <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?rarity=rare,legendary&habitatSlug=forest-aurora"`}
              </CodeBlock>
            </div>

            <div>
              <p className="text-slate-400 text-xs mb-2">{t("docs.examples.curl.searchWithSort")}</p>
              <CodeBlock language="bash">
{`curl "${API_BASE_URL}/search/creatures?size=small&diet=herbivore&sortBy=basePopulation&order=desc"`}
              </CodeBlock>
            </div>
          </div>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-purple-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              {t("docs.examples.fetch.title")}
            </h3>
            <p className="text-slate-300 mb-4">
              {t("docs.examples.fetch.description")}
            </p>
          <CodeBlock language="javascript">
{`// Obtener todas las criaturas
async function getCreatures() {
  const res = await fetch("${API_BASE_URL}/creatures");
  if (!res.ok) throw new Error("Error fetching creatures");
  const data = await res.json();
  return data;
}

// Obtener una criatura por ID
async function getCreatureById(id) {
  const res = await fetch(\`${API_BASE_URL}/creatures/\${id}\`);
  if (!res.ok) throw new Error("Creature not found");
  const data = await res.json();
  return data;
}

// Obtener todos los hábitats
async function getHabitats() {
  const res = await fetch("${API_BASE_URL}/habitats");
  if (!res.ok) throw new Error("Error fetching habitats");
  const data = await res.json();
  return data;
}

// Obtener un hábitat por ID
async function getHabitatById(id) {
  const res = await fetch(\`${API_BASE_URL}/habitats/\${id}\`);
  if (!res.ok) throw new Error("Habitat not found");
  const data = await res.json();
  return data;
}

// Ejemplo de uso
getCreatures().then(console.log).catch(console.error);`}
          </CodeBlock>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-emerald-400 mb-4 flex items-center gap-2">
              <span className="text-2xl">🐍</span>
              {t("docs.examples.python.title")}
            </h3>
            <p className="text-slate-300 mb-4">
              {t("docs.examples.python.description")}
            </p>
            <CodeBlock language="python">
{`import requests

# Obtener todas las criaturas
def get_creatures():
    response = requests.get("${API_BASE_URL}/creatures")
    response.raise_for_status()
    return response.json()

# Obtener una criatura por ID
def get_creature_by_id(creature_id):
    response = requests.get(f"${API_BASE_URL}/creatures/{creature_id}")
    response.raise_for_status()
    return response.json()

# Obtener todos los hábitats
def get_habitats():
    response = requests.get("${API_BASE_URL}/habitats")
    response.raise_for_status()
    return response.json()

# Obtener un hábitat por slug
def get_habitat_by_slug(slug):
    response = requests.get(f"${API_BASE_URL}/habitats/{slug}")
    response.raise_for_status()
    return response.json()

# Ejemplo de uso con filtros
def get_creatures_filtered(rarity=None, habitat_id=None, page=1, page_size=10):
    params = {}
    if rarity:
        params["rarity"] = rarity
    if habitat_id:
        params["habitatId"] = habitat_id
    params["page"] = page
    params["pageSize"] = page_size
    
    response = requests.get("${API_BASE_URL}/creatures", params=params)
    response.raise_for_status()
    return response.json()

# Ejemplo de uso
if __name__ == "__main__":
    creatures = get_creatures()
    print(creatures)
    
    # Obtener criaturas raras
    rare_creatures = get_creatures_filtered(rarity="rare")
    print(rare_creatures)`}
            </CodeBlock>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}