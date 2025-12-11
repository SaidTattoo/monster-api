"use client";

import { API_BASE_URL } from "@/config/api";

interface Creature {
  id: string;
  name: string;
  rarity: string;
  size: string;
  diet?: string;
  imageUrl: string;
  habitatId?: string;
  basePopulation?: number;
}

interface CreatureCardProps {
  creature: Creature;
}

// Get rarity color based on rarity value
const getRarityColor = (rarity: string): string => {
  const normalizedRarity = rarity.toLowerCase();
  if (normalizedRarity === "common") return "text-slate-400 border-slate-500/50";
  if (normalizedRarity === "uncommon") return "text-cyan-400 border-cyan-500/50";
  if (normalizedRarity === "rare") return "text-blue-400 border-blue-500/50";
  if (normalizedRarity === "legendary") return "text-yellow-400 border-yellow-500/50";
  return "text-purple-400 border-purple-500/50";
};

export const CreatureCard = ({ creature }: CreatureCardProps) => {
  const rarityColor = getRarityColor(creature.rarity);

  return (
    <div className="bg-slate-800/60 backdrop-blur-sm border border-purple-500/20 rounded-lg p-4 hover:border-purple-400/50 transition-all duration-300">
      {/* Image */}
      <div className="mb-3 flex justify-center">
        <img
          src={`${API_BASE_URL}${creature.imageUrl}`}
          alt={creature.name}
          className="w-24 h-24 object-contain rounded-lg border-2 border-cyan-500/30 bg-black/40 p-2 hover:border-cyan-400/50 transition-all"
          onError={(e) => {
            // Fallback si la imagen no existe
            (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
              `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" fill="#1e293b"/>
                <text x="50" y="50" font-family="Arial" font-size="12" fill="#64748b" text-anchor="middle" dominant-baseline="middle">No Image</text>
              </svg>`
            )}`;
          }}
        />
      </div>

      {/* Name */}
      <h4 className="text-lg font-semibold text-cyan-300 mb-2 text-center">
        {creature.name}
      </h4>

      {/* Rarity Badge */}
      <div className="flex justify-center mb-2">
        <span
          className={`px-2 py-1 rounded text-xs font-medium border ${rarityColor} bg-black/40`}
        >
          {creature.rarity.toUpperCase()}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-1 text-xs text-slate-400">
        <div className="flex justify-between">
          <span>Size:</span>
          <span className="text-slate-300">{creature.size}</span>
        </div>
        {creature.diet && (
          <div className="flex justify-between">
            <span>Diet:</span>
            <span className="text-slate-300">{creature.diet}</span>
          </div>
        )}
      </div>
    </div>
  );
};

