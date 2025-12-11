"use client";

import { ReactNode, useState } from "react";
import clsx from "clsx";

interface CodeBlockProps {
  language?: string;
  children: ReactNode;
}

export const CodeBlock = ({ language, children }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);
  const text =
    typeof children === "string" ? children.trim() : String(children);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative bg-slate-900/90 backdrop-blur-sm rounded-lg border border-cyan-500/30 border-glow-cyan overflow-hidden transition-all duration-300 hover:border-cyan-400/50 hover:shadow-neon-cyan">
      {/* Header con gradiente */}
      <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/60"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/60"></div>
            <div className="w-2 h-2 rounded-full bg-emerald-500/60"></div>
          </div>
          <span className="text-xs text-cyan-400 font-mono">{language || "code"}</span>
        </div>
        <button
          onClick={handleCopy}
          className={clsx(
            "px-3 py-1 rounded text-xs font-medium transition-all duration-200",
            copied
              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-neon-emerald"
              : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:shadow-glow-cyan"
          )}
        >
          {copied ? "✓ Copiado" : "📋 Copiar"}
        </button>
      </div>
      {/* Código con estilo terminal */}
      <pre className="p-4 text-sm overflow-x-auto bg-black/40">
        <code className="text-cyan-300 font-mono leading-relaxed">
          {children}
        </code>
      </pre>
      {/* Sombra interna sutil */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-cyan-500/5"></div>
    </div>
  );
};