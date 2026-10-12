import React, { useState, useEffect } from 'react';
import { getProjectBySlug } from '../lib/storage';
import { Project } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, ExternalLink } from 'lucide-react';

interface PortfolioDetailPageProps {
  slug: string;
  navigate: (path: string) => void;
}

export const PortfolioDetailPage: React.FC<PortfolioDetailPageProps> = ({ slug, navigate }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProjectBySlug(slug).then((p) => {
      setProject(p);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center font-mono text-cyan-400 text-sm">
        Loading case study...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Project Not Found</h2>
        <p className="text-slate-400 text-sm">The requested case study could not be located.</p>
        <button
          onClick={() => navigate('/portfolio')}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer"
        >
          Return to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/portfolio')}
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Portfolio Case Studies</span>
      </button>

      {/* Header */}
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono text-emerald-400 uppercase tracking-wider">{project.category}</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">{project.clientType}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {project.title}
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Deep-dive content */}
      <div className="space-y-8">
        <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Engineering Context & Challenge</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Quantified outcomes */}
        <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Verified Production Outcomes</h2>
          <div className="space-y-3">
            {project.outcomes.map((outcome, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white flex items-center gap-2">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span>Technologies Deployed</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-slate-900/40 p-8 text-center space-y-4">
        <h3 className="text-xl font-bold text-white">Need a similar architecture for your organization?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Our engineering team can evaluate your current software and provide an architectural blueprint tailored to your scale.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Request Technical Evaluation</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
