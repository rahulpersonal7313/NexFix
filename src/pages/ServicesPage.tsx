import React, { useState, useEffect } from 'react';
import { getServices } from '../lib/storage';
import { Service, ServiceCategory } from '../types';
import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';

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
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          Engineering & Consulting Catalogue
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Digital Solutions & Services
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          From modern corporate web platforms and conversational AI to cross-platform mobile apps and custom enterprise software architectures.
        </p>
      </div>

      {/* Category Tabs (Segmented control) */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((srv) => (
          <div
            key={srv.id}
            onClick={() => navigate(`/services/${srv.slug}`)}
            className="group rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 hover:border-cyan-500/50 transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs text-slate-400 mb-2">{srv.category}</div>
              <h2 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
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

            <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-400">
              <span>View Service Blueprint</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-2xl border border-slate-800 bg-[#080d24]/60 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Need a specialized technical capability?</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Our engineers build bespoke pipelines, custom database migrations, and legacy system integrations.
          </p>
        </div>
        <button
          onClick={() => navigate('/contact')}
          className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-lg shadow-sm whitespace-nowrap shrink-0 transition-all cursor-pointer"
        >
          Consult With An Engineer
        </button>
      </div>
    </div>
  );
};
