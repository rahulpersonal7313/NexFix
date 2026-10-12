import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Sparkles, Zap, Database, Terminal, Shield, Layers } from 'lucide-react';
import { Card3D } from '../motion/Card3D';

interface CinematicProductsProps {
  navigate: (path: string) => void;
}

export const CinematicProducts: React.FC<CinematicProductsProps> = ({ navigate }) => {
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);

  const products = [
    {
      id: 'nexgpt',
      slug: 'nexgpt',
      name: 'NexGPT',
      badge: 'Beta Preview',
      badgeColor: 'text-indigo-400 bg-indigo-950/60 border-indigo-800/50',
      category: 'Artificial Intelligence',
      tagline: 'Contextual AI Assistant & Intelligent Developer Tools',
      description:
        'Engineered for technical workflows, codebase synthesis, and confidential enterprise operations. Integrates zero-data-retention privacy protocols and deterministic JSON schema outputs.',
      version: 'v1.2.0-preview',
      platforms: ['Web', 'Desktop Client', 'REST API'],
      verifiedUrl: 'https://nexgpt.nexfix.com',
      previewType: 'nexgpt_ui',
      accentGradient: 'from-indigo-600 via-violet-600 to-cyan-500',
    },
    {
      id: 'snatch',
      slug: 'snatch',
      name: 'Snatch by NexFix',
      badge: 'Public Beta',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/50',
      category: 'Desktop & Mobile Utility',
      tagline: 'Streamlined Media Utility & Content Manager',
      description:
        'High-speed multi-threaded media buffer streamer engineered for verified sources and personal local archives. Features zero background ad telemetry and lossless audio transcode.',
      version: 'v0.9.4-beta',
      platforms: ['Windows', 'macOS', 'Android'],
      verifiedUrl: 'https://github.com/nexfix-tech/snatch-releases',
      previewType: 'snatch_ui',
      accentGradient: 'from-cyan-600 via-blue-600 to-indigo-500',
    },
    {
      id: 'nexdrive',
      slug: 'nexdrive',
      name: 'NexDrive',
      badge: 'In Development',
      badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800/50',
      category: 'Cloud Infrastructure',
      tagline: 'Encrypted Distributed Backup & File Storage',
      description:
        'Upcoming zero-knowledge cryptographic cloud vault. Partitions file payloads into client-encrypted shards prior to transmission with differential block sync.',
      version: 'v0.1.0-alpha',
      platforms: ['Web', 'Windows', 'macOS', 'Linux'],
      verifiedUrl: undefined,
      previewType: 'nexdrive_ui',
      accentGradient: 'from-violet-600 via-purple-600 to-pink-500',
    },
  ];

  const currentProduct = products[selectedProductIndex];

  return (
    <div className="space-y-8">
      {/* Product Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex gap-2">
          {products.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setSelectedProductIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer select-none ${
                selectedProductIndex === idx
                  ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-[#060918] text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/products')}
          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>All Ecosystem Products</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Cinematic Showcase Stage */}
      <Card3D maxTilt={5} glareOpacity={0.25} className="w-full">
        <div className="relative rounded-2xl border border-slate-800/90 bg-[#070b20]/95 p-6 sm:p-10 backdrop-blur-2xl">
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-0 right-1/4 -mt-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Product Dossier */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${currentProduct.badgeColor}`}>
                  {currentProduct.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {currentProduct.version}
                </span>
              </div>

              <div>
                <h3 className="text-3xl font-bold tracking-tight text-white">
                  {currentProduct.name}
                </h3>
                <p className="text-sm font-medium text-cyan-300 mt-1">
                  {currentProduct.tagline}
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {currentProduct.description}
              </p>

              {/* Supported Platforms */}
              <div className="pt-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Operating Systems & Targets:
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentProduct.platforms.map((plat) => (
                    <span
                      key={plat}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                    >
                      {plat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate(`/products/${currentProduct.slug}`)}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Technical Specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {currentProduct.verifiedUrl ? (
                  <a
                    href={currentProduct.verifiedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors"
                  >
                    <span>Verified Release URL</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs font-mono text-amber-400 bg-amber-950/30 px-3 py-2 rounded-xl border border-amber-900/40">
                    Pre-Release Development Track
                  </span>
                )}
              </div>
            </div>

            {/* Right Column: Simulated Live Interface Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-800 bg-[#040612] p-5 shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <span className="ml-2 text-slate-300">{currentProduct.name} Preview Console</span>
                  </div>
                  <span className="text-cyan-400">Online</span>
                </div>

                {/* NexGPT Mockup */}
                {currentProduct.id === 'nexgpt' && (
                  <div className="py-4 space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-indigo-950/30 border border-indigo-900/50 text-slate-300">
                      <span className="text-indigo-400">User Query:</span> Synthesize zero-trust Firestore ABAC rules for `/services`.
                    </div>
                    <div className="p-3 rounded-lg bg-[#060a1d] border border-cyan-950 text-cyan-200 space-y-1.5">
                      <div className="text-[11px] text-slate-500">NexGPT Engine (Grounded):</div>
                      <div className="text-emerald-400">✓ Invariants verified: 0 security leaks</div>
                      <div className="text-slate-300">allow list: if resource.data.published == true;</div>
                    </div>
                  </div>
                )}

                {/* Snatch Mockup */}
                {currentProduct.id === 'snatch' && (
                  <div className="py-4 space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-[#060a1d] border border-cyan-900/40 space-y-2">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Buffer Stream 01-08</span>
                        <span className="text-cyan-400 tabular-nums">48.2 MB/s</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full w-4/5 animate-pulse" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300">FLAC 24-bit Audio</div>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800 text-cyan-300">Verified Checksum</div>
                    </div>
                  </div>
                )}

                {/* NexDrive Mockup */}
                {currentProduct.id === 'nexdrive' && (
                  <div className="py-4 space-y-3 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-violet-950/20 border border-violet-900/40 space-y-1 text-slate-300">
                      <div className="text-violet-300 font-semibold flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" />
                        <span>Client-Side Zero-Knowledge Vault</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Payload encrypted with ChaCha20-Poly1305 before transmission. Keys never stored on remote servers.
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Architecture: Confidential</span>
                  <span>Ecosystem Ver: 2026.1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card3D>
    </div>
  );
};
