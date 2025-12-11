interface EndpointCardProps {
  method: "GET" | "POST";
  path: string;
  description: string;
}

export const EndpointCard = ({ method, path, description }: EndpointCardProps) => {
  const isGet = method === "GET";
  const colorClasses = isGet
    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:border-emerald-400/60 hover:shadow-neon-emerald"
    : "bg-purple-500/20 text-purple-300 border-purple-500/40 hover:border-purple-400/60 hover:shadow-neon-purple";
  
  const cardBorder = isGet
    ? "border-emerald-500/30 hover:border-emerald-400/50"
    : "border-purple-500/30 hover:border-purple-400/50";

  return (
    <div className={`group relative bg-slate-900/60 backdrop-blur-sm border ${cardBorder} rounded-xl p-5 space-y-3 transition-all duration-300 hover:shadow-lg`}>
      {/* Efecto de brillo en hover */}
      <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isGet ? 'bg-emerald-500/5' : 'bg-purple-500/5'}`}></div>
      
      <div className="flex items-center gap-3 relative z-10">
        <span className={`px-3 py-1 rounded-md text-xs font-bold border transition-all duration-200 ${colorClasses}`}>
          {method}
        </span>
        <span className="font-mono text-sm text-cyan-300 font-medium">{path}</span>
      </div>
      <p className="text-sm text-slate-300 relative z-10 leading-relaxed">{description}</p>
      
      {/* Icono decorativo según método */}
      <div className={`absolute top-4 right-4 opacity-20 group-hover:opacity-30 transition-opacity ${isGet ? 'text-emerald-400' : 'text-purple-400'}`}>
        {isGet ? "↓" : "↑"}
      </div>
    </div>
  );
};