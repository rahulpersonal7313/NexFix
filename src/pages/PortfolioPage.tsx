import React, { useState, useEffect } from 'react';
import { getProjects } from '../lib/storage';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';
import { Card3D } from '../components/motion/Card3D';

interface PortfolioPageProps {
  navigate: (path: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ navigate }) => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getProjects().then((p) => setProjects(p.filter((item) => item.published)));
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-12 bg-grid-pattern">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 text-xs font-mono tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Engineering Case Studies</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Verified Portfolio
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Real production deployments engineered by NexFix. We prioritize quantifiable operational improvements, clean codebase maintainability, and enterprise data security.
        </p>
      </div>

      {/* Projects 3D Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj) => (
          <Card3D
            key={proj.id}
            maxTilt={7}
            glareOpacity={0.2}
            onClick={() => navigate(`/portfolio/${proj.slug}`)}
            className="h-full"
          >
            <div className="h-full rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-8 flex flex-col justify-between backdrop-blur-xl">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{proj.clientType}</span>
                  <span className="font-mono text-cyan-400">{proj.category}</span>
                </div>

                <h2 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {proj.title}
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {proj.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-800/60 space-y-2">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wide">
                    Measurable Deliverables:
                  </div>
                  {proj.outcomes.map((outcome, i) => (
                    <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">›</span>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono bg-slate-900 text-slate-400 border border-slate-800 px-2.5 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="text-xs font-semibold text-emerald-400 group-hover:underline inline-flex items-center gap-1">
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </div>
  );
};
