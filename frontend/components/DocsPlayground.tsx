"use client";

import { useState } from "react";
import { CodeBlock } from "./CodeBlock";
import { CreatureCard } from "./CreatureCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { API_BASE_URL } from "@/config/api";

type EndpointType =
  | "creatures-list"
  | "creatures-detail"
  | "habitats-list"
  | "habitats-detail"
  | "search-creatures"
  | "teams-list"
  | "teams-detail"
  | "simulate";

interface EndpointParams {
  // For creatures-list
  rarity?: string;
  habitatId?: string;
  page?: string;
  pageSize?: string;
  // For detail endpoints
  id?: string;
  // For search-creatures
  q?: string;
  searchRarity?: string;
  size?: string;
  diet?: string;
  habitatSlug?: string;
  sortBy?: string;
  order?: string;
  searchPage?: string;
  searchPageSize?: string;
  // For simulate
  type?: string;
  intensity?: string;
  steps?: string;
}

interface ApiResponse {
  data: any;
  status: number;
  statusText: string;
  responseTime: number;
  timestamp: Date;
  method: string;
  url: string;
}

export const DocsPlayground = () => {
  const { t } = useLanguage();
  const [endpointType, setEndpointType] = useState<EndpointType>("creatures-list");
  const [params, setParams] = useState<EndpointParams>({
    rarity: "",
    habitatId: "",
    page: "",
    pageSize: "",
    id: "",
    q: "",
    searchRarity: "",
    size: "",
    diet: "",
    habitatSlug: "",
    sortBy: "",
    order: "",
    searchPage: "",
    searchPageSize: "",
    type: "",
    intensity: "",
    steps: "",
  });
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Build URL dynamically based on endpoint type
  const buildUrl = (): string => {
    if (endpointType === "simulate") {
      return `${API_BASE_URL}/simulate`;
    }

    if (endpointType === "teams-detail") {
      const id = params.id?.trim();
      if (!id) {
        throw new Error("ID is required for team detail endpoint");
      }
      return `${API_BASE_URL}/teams/${id}`;
    }

    if (endpointType === "teams-list") {
      return `${API_BASE_URL}/teams`;
    }

    if (endpointType === "search-creatures") {
      // For search endpoint: /search/creatures with query params
      const queryParams = new URLSearchParams();
      if (params.q?.trim()) queryParams.append("q", params.q.trim());
      if (params.searchRarity?.trim()) queryParams.append("rarity", params.searchRarity.trim());
      if (params.size?.trim()) queryParams.append("size", params.size.trim());
      if (params.diet?.trim()) queryParams.append("diet", params.diet.trim());
      if (params.habitatSlug?.trim()) queryParams.append("habitatSlug", params.habitatSlug.trim());
      if (params.sortBy?.trim()) queryParams.append("sortBy", params.sortBy.trim());
      if (params.order?.trim()) queryParams.append("order", params.order.trim());
      if (params.searchPage?.trim()) queryParams.append("page", params.searchPage.trim());
      if (params.searchPageSize?.trim()) queryParams.append("pageSize", params.searchPageSize.trim());

      const queryString = queryParams.toString();
      return queryString
        ? `${API_BASE_URL}/search/creatures?${queryString}`
        : `${API_BASE_URL}/search/creatures`;
    }

    const isDetailEndpoint =
      endpointType === "creatures-detail" || endpointType === "habitats-detail";

    if (isDetailEndpoint) {
      // For detail endpoints: /creatures/:id or /habitats/:id
      const resource = endpointType.includes("creatures") ? "creatures" : "habitats";
      const id = params.id?.trim();
      if (!id) {
        throw new Error("ID is required for detail endpoints");
      }
      return `${API_BASE_URL}/${resource}/${id}`;
    } else {
      // For list endpoints: /creatures or /habitats with query params
      const resource = endpointType.includes("creatures") ? "creatures" : "habitats";
      const queryParams = new URLSearchParams();

      if (endpointType === "creatures-list") {
        if (params.rarity?.trim()) queryParams.append("rarity", params.rarity.trim());
        if (params.habitatId?.trim()) queryParams.append("habitatId", params.habitatId.trim());
        if (params.page?.trim()) queryParams.append("page", params.page.trim());
        if (params.pageSize?.trim()) queryParams.append("pageSize", params.pageSize.trim());
      }

      const queryString = queryParams.toString();
      return queryString
        ? `${API_BASE_URL}/${resource}?${queryString}`
        : `${API_BASE_URL}/${resource}`;
    }
  };

  // Build request body for POST requests
  const buildRequestBody = (): any => {
    if (endpointType === "simulate") {
      const body: any = {};
      if (params.type?.trim()) {
        body.type = params.type.trim();
      }
      if (params.intensity?.trim()) {
        const intensity = parseInt(params.intensity.trim(), 10);
        if (!isNaN(intensity) && intensity >= 1 && intensity <= 10) {
          body.intensity = intensity;
        }
      }
      return body;
    }
    return null;
  };

  // Generate curl command
  const generateCurlCommand = (): string => {
    try {
      const url = buildUrl();
      if (endpointType === "simulate") {
        const body = buildRequestBody();
        if (body.type) {
          const bodyJson = JSON.stringify(body);
          return `curl -X POST "${url}" \\\n  -H "Content-Type: application/json" \\\n  -d '${bodyJson}'`;
        }
        return `curl -X POST "${url}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"type":"DROUGHT"}'`;
      }
      return `curl "${url}"`;
    } catch {
      return `curl "${API_BASE_URL}/..."`;
    }
  };

  // Copy curl to clipboard
  const handleCopyCurl = async () => {
    try {
      const curlCommand = generateCurlCommand();
      await navigator.clipboard.writeText(curlCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Handle parameter change
  const handleParamChange = (key: keyof EndpointParams, value: string) => {
    setParams((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Reset params when endpoint changes
  const handleEndpointChange = (newEndpoint: EndpointType) => {
    setEndpointType(newEndpoint);
    setParams({
      rarity: "",
      habitatId: "",
      page: "",
      pageSize: "",
      id: "",
      q: "",
      searchRarity: "",
      size: "",
      diet: "",
      habitatSlug: "",
      sortBy: "",
      order: "",
      searchPage: "",
      searchPageSize: "",
      type: "",
      intensity: "",
      steps: "",
    });
    setResponse(null);
    setError(null);
  };

  // Execute API request
  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const url = buildUrl();
      const startTime = performance.now();

      const isPostRequest = endpointType === "simulate";
      const body = isPostRequest ? buildRequestBody() : null;

      if (isPostRequest && !body?.type) {
        throw new Error("Type is required for simulate endpoint");
      }

      const fetchOptions: RequestInit = {
        method: isPostRequest ? "POST" : "GET",
        headers: isPostRequest ? { "Content-Type": "application/json" } : {},
      };

      if (body) {
        fetchOptions.body = JSON.stringify(body);
      }

      const res = await fetch(url, fetchOptions);
      const endTime = performance.now();
      const responseTime = Math.round(endTime - startTime);

      let data: any;
      try {
        data = await res.json();
      } catch {
        data = { message: "No JSON response" };
      }

      if (!res.ok) {
        throw new Error(
          data.error?.message || `Error ${res.status}: ${res.statusText}`
        );
      }

      setResponse({
        data,
        status: res.status,
        statusText: res.statusText,
        responseTime,
        timestamp: new Date(),
        method: isPostRequest ? "POST" : "GET",
        url,
      });
    } catch (err: any) {
      setError(err.message || "Error making request");
    } finally {
      setLoading(false);
    }
  };

  // Get status color based on status code
  const getStatusColor = (status: number): string => {
    if (status >= 200 && status < 300) return "text-emerald-400";
    if (status >= 300 && status < 400) return "text-yellow-400";
    return "text-red-400";
  };

  // Check if required params are provided
  const isDetailEndpoint =
    endpointType === "creatures-detail" || 
    endpointType === "habitats-detail" ||
    endpointType === "teams-detail";
  const isIdRequired = isDetailEndpoint && !params.id?.trim();
  const isSimulateEndpoint = endpointType === "simulate";
  const isSimulateTypeRequired = isSimulateEndpoint && !params.type?.trim();
  const isSearchEndpoint = endpointType === "search-creatures";
  const isTeamsEndpoint = endpointType === "teams-list" || endpointType === "teams-detail";

  return (
    <div className="bg-slate-900/60 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 space-y-6 border-glow-cyan">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">🚀</span>
        <h3 className="text-2xl font-bold text-cyan-400">{t("docs.playground.title")}</h3>
      </div>
      <p className="text-slate-300 text-sm mb-6">
        {t("docs.playground.ensureBackend")}
      </p>

      {/* Request Builder Section */}
      <div className="space-y-4 p-5 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-cyan-500/20">
        <h4 className="text-lg font-semibold text-cyan-300 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full"></span>
          Request Builder
        </h4>

        {/* Endpoint Selector */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-cyan-300">
            {t("docs.playground.endpoint")}
          </label>
          <select
            value={endpointType}
            onChange={(e) => handleEndpointChange(e.target.value as EndpointType)}
            className="w-full bg-black/60 border border-cyan-500/30 rounded-lg px-4 py-2.5 text-cyan-300 font-mono text-sm focus:outline-none focus:border-cyan-400 focus:shadow-glow-cyan transition-all"
          >
          <option value="creatures-list">GET /creatures</option>
          <option value="creatures-detail">GET /creatures/:id</option>
          <option value="habitats-list">GET /habitats</option>
          <option value="habitats-detail">GET /habitats/:id</option>
          <option value="search-creatures">GET /search/creatures</option>
          <option value="teams-list">GET /teams</option>
          <option value="teams-detail">GET /teams/:id</option>
          <option value="simulate">POST /simulate</option>
          </select>
        </div>

        {/* Dynamic Parameters */}
        <div className="space-y-4 p-4 bg-black/40 rounded-lg border border-purple-500/20">
        <p className="text-xs text-purple-300 font-medium mb-2">
          {isDetailEndpoint || isSimulateEndpoint
            ? t("docs.playground.requiredParams")
            : t("docs.playground.optionalParams")}
        </p>

        {/* Help text for search endpoint */}
        {isSearchEndpoint && (
          <p className="text-xs text-slate-400 mb-3 italic">
            {t("docs.playground.searchHelp")}
          </p>
        )}

        {/* Help text for teams endpoint */}
        {isTeamsEndpoint && (
          <p className="text-xs text-slate-400 mb-3 italic">
            {t("docs.playground.teamsHelp")}
          </p>
        )}

        {/* ID input for detail endpoints */}
        {isDetailEndpoint && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">
              ID <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={params.id || ""}
              onChange={(e) => handleParamChange("id", e.target.value)}
              placeholder="e.g., 1, 2, 3..."
              className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
            />
          </div>
        )}

        {/* Parameters for creatures-list */}
        {endpointType === "creatures-list" && (
          <>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                {t("docs.playground.rarity")}
              </label>
              <select
                value={params.rarity || ""}
                onChange={(e) => handleParamChange("rarity", e.target.value)}
                className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all"
              >
                <option value="">{t("docs.playground.all")}</option>
                <option value="common">common</option>
                <option value="rare">rare</option>
                <option value="legendary">legendary</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                {t("docs.playground.habitatId")}
              </label>
              <input
                type="text"
                value={params.habitatId || ""}
                onChange={(e) => handleParamChange("habitatId", e.target.value)}
                placeholder="e.g., clx123..."
                className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                  Page
                </label>
                <input
                  type="number"
                  min="1"
                  value={params.page || ""}
                  onChange={(e) => handleParamChange("page", e.target.value)}
                  placeholder="1"
                  className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                  Page Size
                </label>
                <input
                  type="number"
                  min="1"
                  value={params.pageSize || ""}
                  onChange={(e) => handleParamChange("pageSize", e.target.value)}
                  placeholder="10"
                  className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
                />
              </div>
            </div>
          </>
        )}

        {/* Parameters for POST /simulate */}
        {isSimulateEndpoint && (
          <>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Type <span className="text-red-400">*</span>
              </label>
              <select
                value={params.type || ""}
                onChange={(e) => handleParamChange("type", e.target.value)}
                className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all"
              >
                <option value="">Select type...</option>
                <option value="DROUGHT">DROUGHT</option>
                <option value="PLAGUE">PLAGUE</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Intensity (1-10)
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={params.intensity || ""}
                onChange={(e) => handleParamChange("intensity", e.target.value)}
                placeholder="5"
                className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                steps (1-10)
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={params.steps || ""}
                onChange={(e) => handleParamChange("steps", e.target.value)}
                placeholder="3"
                className="w-full bg-black/60 border border-purple-500/30 rounded-lg px-4 py-2 text-purple-300 font-mono text-sm focus:outline-none focus:border-purple-400 focus:shadow-neon-purple transition-all placeholder:text-purple-500/50"
              />
            </div>

            <p className="text-xs text-slate-400 italic">
              {t("docs.playground.simulateHelp")}
            </p>
          </>
        )}
      </div>

      {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={handleFetch}
            disabled={loading || isIdRequired || isSimulateTypeRequired}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 border-2 border-cyan-500/50 text-cyan-300 font-semibold rounded-lg transition-all duration-300 hover:border-cyan-400 hover:shadow-neon-cyan hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>{t("docs.playground.executing")}</span>
              </>
            ) : (
              <>
                <span>▶</span>
                <span>{t("docs.playground.runRequest")}</span>
              </>
            )}
          </button>

          <button
            onClick={handleCopyCurl}
            disabled={isIdRequired || isSimulateTypeRequired}
            className="px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-500/50 text-purple-300 font-semibold rounded-lg transition-all duration-300 hover:border-purple-400 hover:shadow-neon-purple hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <span>✓</span>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <span>📋</span>
                <span>Copy as curl</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Response Viewer Section */}
      <div className="space-y-4 p-5 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-emerald-500/20">
        <h4 className="text-lg font-semibold text-emerald-300 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-cyan-400 rounded-full"></span>
          Response Viewer
        </h4>

        {/* Initial State */}
        {!response && !error && !loading && (
          <div className="text-center py-12 px-4 bg-black/30 rounded-lg border border-slate-700/50">
            <p className="text-slate-400 text-sm">
              Select an endpoint and run a request to see the response here
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12 px-4 bg-black/30 rounded-lg border border-cyan-500/30">
            <div className="flex flex-col items-center gap-3">
              <span className="animate-spin text-3xl">⏳</span>
              <p className="text-cyan-400 text-sm font-medium">Executing request...</p>
            </div>
          </div>
        )}

        {/* Response or Error State */}
        {(response || error) && (
          <div className="space-y-4">
            {/* Response Metadata */}
            {response && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 bg-black/40 rounded-lg border border-emerald-500/20">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Method</p>
                  <p className="text-sm font-mono text-cyan-400">{response.method}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Status</p>
                  <p className={`text-sm font-mono font-semibold ${getStatusColor(response.status)}`}>
                    {response.status} {response.statusText}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Response Time</p>
                  <p className="text-sm font-mono text-emerald-400">{response.responseTime}ms</p>
                </div>
              </div>
            )}

            {/* Request URL */}
            {response && (
              <div className="p-3 bg-black/40 rounded-lg border border-cyan-500/20">
                <p className="text-xs text-slate-400 mb-1">Request URL</p>
                <code className="text-xs text-cyan-400 font-mono break-all block">
                  {response.url}
                </code>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="p-4 bg-red-950/30 border border-red-500/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400 text-lg">❌</span>
                  <p className="text-red-400 font-semibold">Error</p>
                </div>
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* Simulation Timeline (if response is from /simulate) */}
            {response && isSimulateEndpoint && response.data?.steps && (
              <div className="bg-black/40 border border-violet-500/20 rounded-lg p-4 mb-4">
                <p className="text-sm font-medium text-violet-300 mb-4">
                  Simulation Timeline ({response.data.steps.length} steps)
                </p>
                <div className="space-y-3">
                  {response.data.steps.map((step: any, index: number) => (
                    <div
                      key={index}
                      className="bg-slate-800/60 border border-violet-500/30 rounded-lg p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-500/20 border border-violet-400/50 flex items-center justify-center text-violet-300 font-bold text-sm">
                          {step.step}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-slate-300 mb-2">{step.description}</p>
                          <div className="flex gap-4 text-xs text-slate-400">
                            <span>
                              {step.habitats?.length || 0} habitat{step.habitats?.length !== 1 ? 's' : ''}
                            </span>
                            <span>
                              {step.creatures?.length || 0} creature{step.creatures?.length !== 1 ? 's' : ''}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Creatures Gallery (if response contains creatures, but not from simulate) */}
            {response && !isSimulateEndpoint && (() => {
              const data = response.data;
              let creatures: any[] = [];

              // Extract creatures from different response formats
              if (Array.isArray(data)) {
                creatures = data.filter((item: any) => item.imageUrl);
              } else if (data?.data && Array.isArray(data.data)) {
                creatures = data.data.filter((item: any) => item.imageUrl);
              } else if (data?.creatures && Array.isArray(data.creatures)) {
                creatures = data.creatures.filter((item: any) => item.imageUrl);
              } else if (data?.imageUrl) {
                creatures = [data];
              }

              return creatures.length > 0 ? (
                <div className="bg-black/40 border border-purple-500/20 rounded-lg p-4">
                  <p className="text-sm font-medium text-purple-300 mb-3">
                    Creatures ({creatures.length})
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {creatures.map((creature: any) => (
                      <CreatureCard key={creature.id || creature.name} creature={creature} />
                    ))}
                  </div>
                </div>
              ) : null;
            })()}

            {/* Response Body */}
            <div className="bg-black/60 border border-cyan-500/30 rounded-lg overflow-hidden border-glow-cyan">
              <div className="p-4 max-h-96 overflow-auto">
                <CodeBlock language="json">
                  {error
                    ? JSON.stringify({ error: error }, null, 2)
                    : JSON.stringify(response?.data, null, 2)}
                </CodeBlock>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

