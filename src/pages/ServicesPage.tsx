import React, { useState, useEffect } from 'react';
import { getServices } from '../lib/storage';
import { Service } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card3D } from '../components/motion/Card3D';

interface ServicesPageProps {
  navigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ navigate }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    getServices().then((s) => setServices(s.filter((item) => item.published)));
  }, []);

  const categories = [
    'All',
    'Website Development',
    'AI & Intelligent Systems',
    'Mobile & Web Applications',
    'Software & SaaS',
    'Digital Business Services',
    'Technology Support',
  ];

  const filtered = selectedCategory === 'All'
    ? services
    : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12 bg-grid-pattern">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>Engineering & Consulting Catalogue</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Digital Solutions & Services
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          From modern corporate web platforms and conversational AI to cross-platform mobile apps and custom enterprise software architectures.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer select-none ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-[#060918] text-slate-400 hover:text-white hover:bg-slate-800/60 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 3D Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((srv) => (
          <Card3D
            key={srv.id}
            maxTilt={8}
            glareOpacity={0.2}
            onClick={() => navigate(`/services/${srv.slug}`)}
            className="h-full"
          >
            <div className="h-full rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl">
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono text-cyan-400">{srv.category}</span>
                  <span className="text-[11px] font-mono text-slate-500">Verified</span>
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {srv.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {srv.shortDescription}
                </p>

                <div className="mt-4 space-y-1.5 pt-3 border-t border-slate-800/60">
                  {srv.benefits.slice(0, 2).map((b, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-400 font-semibold">
                <span>View Service Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Card3D>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-2xl border border-cyan-500/30 bg-[#070b20]/90 p-8 flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-xl">
        <div>
          <h3 className="text-xl font-bold text-white">Need a specialized technical capability?</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Our engineers build bespoke pipelines, custom database migrations, and legacy system integrations.
          </p>
        </div>
        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md whitespace-nowrap shrink-0 transition-all cursor-pointer font-bold"
        >
          Consult With An Engineer
        </button>
      </div>
    </div>
  );
};
