import React, { useState, useEffect } from 'react';
import { getProducts } from '../lib/storage';
import { Product } from '../types';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Card3D } from '../components/motion/Card3D';
import { TechVisual } from '../components/common/TechVisual';

interface ProductsPageProps {
  navigate: (path: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ navigate }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then((p) => setProducts(p.filter((item) => item.published)));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12 bg-grid-pattern">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-950/40 text-indigo-300 text-xs font-mono tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <span>Proprietary Applications & Tools</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          NexFix Product Ecosystem
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Engineered tools, AI workspaces, and utilities created and maintained by NexFix. Each product represents our commitment to privacy, speed, and clean software ergonomics.
        </p>
      </div>

      {/* Product 3D Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((prod) => (
          <Card3D
            key={prod.id}
            maxTilt={7}
            glareOpacity={0.2}
            className="h-full"
          >
            <div className="h-full rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 flex flex-col justify-between backdrop-blur-xl">
              <div>
                {/* Product Visual Container */}
                <div className="mb-5">
                  <TechVisual
                    variant={
                      prod.slug === 'snatch'
                        ? 'product_snatch'
                        : prod.slug === 'nexgpt'
                        ? 'product_nexgpt'
                        : prod.slug === 'nexdrive'
                        ? 'product_nexdrive'
                        : 'compact'
                    }
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-mono text-cyan-400">{prod.category}</span>
                  <span className={`font-mono px-2 py-0.5 rounded text-[11px] ${
                    prod.status === 'Beta'
                      ? 'text-cyan-400 bg-cyan-950/50 border border-cyan-800/40'
                      : prod.status === 'Available'
                      ? 'text-emerald-400 bg-emerald-950/50 border border-emerald-800/40'
                      : 'text-amber-400 bg-amber-950/50 border border-amber-800/40'
                  }`}>
                    {prod.status}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white">
                  {prod.name}
                </h2>
                <p className="text-xs text-cyan-400 mt-0.5">
                  {prod.tagline}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {prod.description}
                </p>

                {/* Platforms */}
                <div className="mt-4 pt-3 border-t border-slate-800/60">
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">Platforms:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {prod.platforms.map((p) => (
                      <span
                        key={p}
                        className="text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => navigate(`/products/${prod.slug}`)}
                  className="text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Specifications & Notes
                </button>

                {prod.verifiedDownloadUrl ? (
                  <a
                    href={prod.verifiedDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-sm"
                  >
                    <span>Verified Release</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    {prod.status}
                  </span>
                )}
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </div>
  );
};
