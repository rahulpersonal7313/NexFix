import React, { useState } from 'react';
import { Cpu, Globe, Smartphone, Database, Server, Zap, Shield, Sparkles } from 'lucide-react';

interface TechVisualProps {
  className?: string;
  variant?: 'hero' | 'compact' | 'product_snatch' | 'product_nexgpt' | 'product_nexdrive';
}

export const TechVisual: React.FC<TechVisualProps> = ({ className = '', variant = 'hero' }) => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  if (variant === 'product_nexgpt') {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-indigo-900/60 bg-gradient-to-b from-[#0b102b] to-[#060918] p-6 ${className}`}>
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="flex items-center justify-between border-b border-indigo-900/40 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/30 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">NexGPT Architecture</div>
              <div className="text-xs text-indigo-300/70">Contextual Reasoning Engine</div>
            </div>
          </div>
          <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40">
            v1.2.0-preview
          </span>
        </div>
        <div className="space-y-3 font-mono text-xs">
          <div className="rounded-lg bg-[#040714] p-3 border border-indigo-950 text-slate-300">
            <span className="text-indigo-400">INPUT:</span> Parse multi-tiered operational data and synthesize API schemas.
          </div>
          <div className="rounded-lg bg-indigo-950/20 p-3 border border-indigo-900/40 text-cyan-200">
            <span className="text-cyan-400">OUTPUT:</span> Deterministic typed contracts with zero external training leakage.
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-center">
            <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">RAG Grounded</div>
            <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">Zero Retention</div>
            <div className="p-2 rounded bg-slate-900/80 border border-slate-800 text-slate-300">Low Latency</div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'product_snatch') {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-cyan-900/60 bg-gradient-to-b from-[#071328] to-[#040a16] p-6 ${className}`}>
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="flex items-center justify-between border-b border-cyan-900/40 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600/30 text-cyan-400 border border-cyan-500/30">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Snatch by NexFix</div>
              <div className="text-xs text-cyan-300/70">Multi-Thread Stream Pipeline</div>
            </div>
          </div>
          <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
            v0.9.4-beta
          </span>
        </div>
        <div className="space-y-3 font-mono text-xs">
          <div className="rounded-lg bg-[#030812] p-3 border border-cyan-950 text-slate-300 space-y-2">
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Concurrent Segment Streaming</span>
              <span className="text-cyan-400 tabular-nums">8/8 Active</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full w-4/5 animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="text-slate-500">Audio Extractor</div>
              <div className="text-white font-medium">Lossless FLAC / MP3</div>
            </div>
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="text-slate-500">Privacy Status</div>
              <div className="text-cyan-400 font-medium">100% Local Archive</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'product_nexdrive') {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-violet-900/60 bg-gradient-to-b from-[#110d29] to-[#080616] p-6 ${className}`}>
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="flex items-center justify-between border-b border-violet-900/40 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600/30 text-violet-400 border border-violet-500/30">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">NexDrive Cloud Vault</div>
              <div className="text-xs text-violet-300/70">Cryptographic Storage Protocol</div>
            </div>
          </div>
          <span className="text-[11px] font-mono text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40">
            In Development
          </span>
        </div>
        <div className="space-y-3 font-mono text-xs">
          <div className="rounded-lg bg-[#060410] p-3 border border-violet-950 text-slate-300">
            <div className="flex items-center gap-2 text-violet-300 text-xs mb-1">
              <Shield className="w-3.5 h-3.5 text-violet-400" />
              <span>Zero-Knowledge Encryption Spec</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Client-side cryptographic key derivation. File payloads partitioned into encrypted shards before transmission.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="text-slate-500">Sync Engine</div>
              <div className="text-white font-medium">Differential Block Sync</div>
            </div>
            <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800 text-slate-300">
              <div className="text-slate-500">Versioning</div>
              <div className="text-violet-300 font-medium">Point-in-Time Rollback</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Hero main visual
  const nodes = [
    { id: 'ai', title: 'Intelligent AI', desc: 'RAG & Reasoning Models', icon: Cpu, x: 200, y: 80, color: 'text-violet-400', border: 'border-violet-500/40', bg: 'bg-violet-950/40' },
    { id: 'web', title: 'Web Platforms', desc: 'Sub-second Architecture', icon: Globe, x: 80, y: 190, color: 'text-cyan-400', border: 'border-cyan-500/40', bg: 'bg-cyan-950/40' },
    { id: 'mobile', title: 'Mobile & Apps', desc: 'Android & Cross-Platform', icon: Smartphone, x: 320, y: 190, color: 'text-indigo-400', border: 'border-indigo-500/40', bg: 'bg-indigo-950/40' },
    { id: 'cloud', title: 'Cloud & Database', desc: 'Encrypted Persistence', icon: Database, x: 120, y: 310, color: 'text-sky-400', border: 'border-sky-500/40', bg: 'bg-sky-950/40' },
    { id: 'api', title: 'APIs & Microservices', desc: 'Automated Event Pipelines', icon: Server, x: 280, y: 310, color: 'text-emerald-400', border: 'border-emerald-500/40', bg: 'bg-emerald-950/40' },
  ];

  return (
    <div className={`relative w-full max-w-xl mx-auto select-none ${className}`}>
      {/* Background glow effects */}
      <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

      {/* Main glass card */}
      <div className="relative rounded-2xl border border-slate-800/80 bg-[#090e24]/80 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-indigo-950/30">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              NexFix Engineering Ecosystem
            </span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Active Core Systems
          </span>
        </div>

        {/* SVG Pathways */}
        <div className="relative h-80 w-full overflow-hidden">
          <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 400 380">
            <defs>
              <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Connecting lines */}
            <line x1="200" y1="90" x2="100" y2="190" stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="200" y1="90" x2="300" y2="190" stroke="url(#lineGrad1)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="100" y1="190" x2="130" y2="300" stroke="url(#lineGrad2)" strokeWidth="1.5" />
            <line x1="300" y1="190" x2="270" y2="300" stroke="url(#lineGrad2)" strokeWidth="1.5" />
            <line x1="130" y1="300" x2="270" y2="300" stroke="#38bdf8" strokeWidth="1" strokeOpacity="0.3" />
            <line x1="200" y1="90" x2="200" y2="245" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.25" />

            {/* Center Nexus pulse */}
            <circle cx="200" cy="245" r="28" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.4" />
            <circle cx="200" cy="245" r="6" fill="#38bdf8" />
          </svg>

          {/* Center Nexus label */}
          <div className="absolute top-[228px] left-[155px] text-center pointer-events-none">
            <span className="text-[10px] font-mono tracking-wider uppercase text-slate-400">
              NexFix Core
            </span>
          </div>

          {/* Node 1: AI */}
          <div
            onMouseEnter={() => setActiveNode('ai')}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute top-4 left-1/2 -translate-x-1/2 cursor-pointer transition-transform hover:scale-105"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-violet-500/40 bg-violet-950/60 backdrop-blur-md px-3.5 py-2 shadow-lg shadow-violet-950/40">
              <Cpu className="w-4 h-4 text-violet-400" />
              <div>
                <div className="text-xs font-semibold text-white">Intelligent AI</div>
                <div className="text-[10px] text-violet-300/80">LLMs & Neural Systems</div>
              </div>
            </div>
          </div>

          {/* Node 2: Web Platforms */}
          <div
            onMouseEnter={() => setActiveNode('web')}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute top-36 left-2 cursor-pointer transition-transform hover:scale-105"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-cyan-500/40 bg-cyan-950/60 backdrop-blur-md px-3.5 py-2 shadow-lg shadow-cyan-950/40">
              <Globe className="w-4 h-4 text-cyan-400" />
              <div>
                <div className="text-xs font-semibold text-white">Web Platforms</div>
                <div className="text-[10px] text-cyan-300/80">React & Modern Web</div>
              </div>
            </div>
          </div>

          {/* Node 3: Mobile & Apps */}
          <div
            onMouseEnter={() => setActiveNode('mobile')}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute top-36 right-2 cursor-pointer transition-transform hover:scale-105"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-indigo-500/40 bg-indigo-950/60 backdrop-blur-md px-3.5 py-2 shadow-lg shadow-indigo-950/40">
              <Smartphone className="w-4 h-4 text-indigo-400" />
              <div>
                <div className="text-xs font-semibold text-white">Mobile Apps</div>
                <div className="text-[10px] text-indigo-300/80">Android & PWAs</div>
              </div>
            </div>
          </div>

          {/* Node 4: Cloud & Database */}
          <div
            onMouseEnter={() => setActiveNode('cloud')}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute bottom-2 left-6 cursor-pointer transition-transform hover:scale-105"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-sky-500/40 bg-sky-950/60 backdrop-blur-md px-3 py-1.5 shadow-lg shadow-sky-950/40">
              <Database className="w-3.5 h-3.5 text-sky-400" />
              <div>
                <div className="text-xs font-semibold text-white">Cloud Database</div>
                <div className="text-[10px] text-sky-300/80">Firestore & SQL</div>
              </div>
            </div>
          </div>

          {/* Node 5: APIs & Microservices */}
          <div
            onMouseEnter={() => setActiveNode('api')}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute bottom-2 right-6 cursor-pointer transition-transform hover:scale-105"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/60 backdrop-blur-md px-3 py-1.5 shadow-lg shadow-emerald-950/40">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <div>
                <div className="text-xs font-semibold text-white">APIs & Automation</div>
                <div className="text-[10px] text-emerald-300/80">Event Pipelines</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Telemetry caption */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
          <span>Architectural Integrity: Full Stack</span>
          <span className="font-mono text-cyan-400">
            {activeNode ? `Focus: ${activeNode.toUpperCase()}` : 'System Operational'}
          </span>
        </div>
      </div>
    </div>
  );
};
