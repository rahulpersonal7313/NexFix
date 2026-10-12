import React, { useState, useEffect } from 'react';
import { getProductBySlug } from '../lib/storage';
import { Product } from '../types';
import { ArrowLeft, ExternalLink, CheckCircle2, Shield, AlertCircle, FileText } from 'lucide-react';
import { TechVisual } from '../components/common/TechVisual';

interface ProductDetailPageProps {
  slug: string;
  navigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, navigate }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProductBySlug(slug).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center font-mono text-cyan-400 text-sm">
        Loading product specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Product Not Found</h2>
        <p className="text-slate-400 text-sm">The requested product could not be located in our ecosystem.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer"
        >
          Return to Product Catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/products')}
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Product Ecosystem</span>
      </button>

      {/* Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-slate-800 pb-8">
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
              {product.category}
            </span>
            <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
              product.status === 'Beta'
                ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/40'
                : product.status === 'Available'
                ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-800/40'
                : 'text-amber-400 bg-amber-950/40 border border-amber-800/40'
            }`}>
              {product.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {product.name}
          </h1>
          <p className="text-base text-cyan-300 font-medium">
            {product.tagline}
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            {product.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {product.verifiedDownloadUrl ? (
              <a
                href={product.verifiedDownloadUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Access Verified Release</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/30 border border-amber-800/40 text-amber-300 text-xs">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Development In Progress — Public downloads open at next milestone</span>
              </div>
            )}

            {product.version && (
              <span className="text-xs font-mono text-slate-400">
                Current Version: <span className="text-white">{product.version}</span>
              </span>
            )}
          </div>
        </div>

        {/* Visual Card */}
        <div className="md:col-span-5">
          <TechVisual
            variant={
              product.slug === 'snatch'
                ? 'product_snatch'
                : product.slug === 'nexgpt'
                ? 'product_nexgpt'
                : product.slug === 'nexdrive'
                ? 'product_nexdrive'
                : 'compact'
            }
          />
        </div>
      </div>

      {/* Features & Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-slate-800 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Verified Product Features</h2>
          <ul className="space-y-3">
            {product.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Platform Compatibility & Targets</h2>
          <div className="space-y-3">
            <div className="text-xs text-slate-300 leading-relaxed">
              Tested across verified environments for maximum stability and low memory footprints.
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {product.platforms.map((plat) => (
                <span
                  key={plat}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-mono text-white"
                >
                  {plat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Release Notes */}
      {product.releaseNotes && product.releaseNotes.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#080d24]/60 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-white font-semibold text-base">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Release Notes & Changelog</span>
          </div>
          <div className="space-y-2">
            {product.releaseNotes.map((note, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                <span className="text-cyan-400 font-mono">•</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
