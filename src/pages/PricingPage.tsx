import React from 'react';
import { ArrowRight, CheckCircle2, Shield, Clock, FileCheck } from 'lucide-react';

interface PricingPageProps {
  navigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ navigate }) => {
  const models = [
    {
      title: 'Fixed-Price Milestones',
      subtitle: 'For well-scoped projects with clear specifications',
      bestFor: 'Corporate websites, landing pages, defined mobile MVPs, and targeted API integrations.',
      highlights: [
        'Guaranteed deliverables tied to verifiable milestone releases',
        'Transparent upfront fee with zero surprise hourly overages',
        'Comprehensive 30-day post-launch warranty and bug fixes included',
        'Complete repository and design asset transfer upon completion',
      ],
      ctaText: 'Request Fixed-Price Scope',
    },
    {
      title: 'Dedicated Engineering Sprints',
      subtitle: 'For evolving products and agile software development',
      bestFor: 'Custom SaaS platforms, iterative AI systems, internal ERP tooling, and venture-backed MVPs.',
      highlights: [
        'Bi-weekly engineering sprints with live staging demo calls',
        'Direct Slack/Discord access to senior engineers',
        'Flexible backlog prioritization as user feedback arrives',
        'Continuous automated CI/CD pipeline deployments',
      ],
      featured: true,
      ctaText: 'Reserve Engineering Sprints',
    },
    {
      title: 'Retainer & SLA Maintenance',
      subtitle: 'For long-term reliability and platform security',
      bestFor: 'High-traffic commercial platforms, compliance-sensitive software, and live mobile apps.',
      highlights: [
        'Guaranteed response SLAs for critical uptime incidents',
        'Proactive dependency upgrades and security patch auditing',
        'Monthly performance profiling and Core Web Vitals checks',
        'Dedicated engineering hours for minor feature enhancements',
      ],
      ctaText: 'Review Maintenance Retainers',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          Transparent Engagement Models
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Pricing & Project Estimates
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Because software scope varies greatly based on technical complexity, integrations, and compliance, we provide clear, deterministic proposals based on concrete milestone deliverables.
        </p>
      </div>

      {/* Engagement Models */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {models.map((model) => (
          <div
            key={model.title}
            className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between ${
              model.featured
                ? 'border-cyan-500/50 bg-[#08102e] shadow-xl shadow-cyan-950/30 ring-1 ring-cyan-500/30'
                : 'border-slate-800/80 bg-[#070b1e]/70'
            }`}
          >
            <div>
              {model.featured && (
                <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider mb-2">
                  Most Popular for SaaS & AI
                </div>
              )}
              <h2 className="text-xl font-bold text-white">
                {model.title}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {model.subtitle}
              </p>

              <div className="mt-5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                <span className="text-slate-400 font-medium">Best for: </span>
                {model.bestFor}
              </div>

              <div className="mt-6 space-y-3">
                {model.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${model.featured ? 'text-cyan-400' : 'text-indigo-400'}`} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/60">
              <button
                onClick={() => navigate('/contact')}
                className={`w-full py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  model.featured
                    ? 'text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-md shadow-cyan-500/20'
                    : 'text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80'
                }`}
              >
                <span>{model.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Scope Evaluation Process */}
      <div className="rounded-2xl border border-slate-800 bg-[#080d24]/60 p-8 sm:p-10 space-y-6">
        <h3 className="text-xl font-bold text-white">How We Estimate Your Project</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-300">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold">
              <FileCheck className="w-4 h-4" />
              <span>1. Specification Review</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              We review your functional specifications, target user flows, and third-party dependencies to estimate architectural complexity.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 font-semibold">
              <Clock className="w-4 h-4" />
              <span>2. Milestone Roadmap</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              We break down the build into sequential milestone phases with clear deliverables, review dates, and acceptance criteria.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Shield className="w-4 h-4" />
              <span>3. Fixed Proposal</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              We deliver a formal written statement of work with transparent milestone costs, timeline targets, and warranty terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
