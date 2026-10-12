import React from 'react';
import { ArrowRight, Cpu, Globe, Smartphone, Layers } from 'lucide-react';
import { Card3D } from '../components/motion/Card3D';

interface SolutionsPageProps {
  navigate: (path: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ navigate }) => {
  const solutions = [
    {
      id: 'sol-ai',
      badge: 'Cognitive Computing',
      title: 'Enterprise AI & Workflow Systems',
      description: 'End-to-end integration of private RAG pipelines, intelligent document parsers, and conversational support engines that eliminate manual operational bottlenecks.',
      deliverables: ['Custom RAG Knowledge Bases', 'Function Calling APIs', 'Automated Synthesis & OCR', 'Zero Data Retention Guardrails'],
      icon: Cpu,
      accent: 'border-violet-500/30 text-violet-400',
    },
    {
      id: 'sol-web',
      badge: 'High-Performance Web',
      title: 'Modern Digital Experience Platforms',
      description: 'Corporate web platforms, commercial storefronts, and lead acquisition engines built on modern frameworks with sub-second response times.',
      deliverables: ['Responsive Component Libraries', 'Core Web Vitals Optimization', 'Headless CMS Architecture', 'Edge CDN Caching'],
      icon: Globe,
      accent: 'border-cyan-500/30 text-cyan-400',
    },
    {
      id: 'sol-mobile',
      badge: 'Cross-Device Software',
      title: 'Mobile Applications & Installable PWAs',
      description: 'Android native and Progressive Web Apps built for field teams and consumers. Featuring offline cache persistence, biometric login, and background sync.',
      deliverables: ['Android Kotlin / Jetpack Compose', 'Offline-First Local DB Sync', 'Biometric Authentication', 'Push Notification Services'],
      icon: Smartphone,
      accent: 'border-indigo-500/30 text-indigo-400',
    },
    {
      id: 'sol-saas',
      badge: 'Custom Architecture',
      title: 'Bespoke Software & ERP Platforms',
      description: 'Tailored enterprise software replacing bloated third-party tools. We handle customer management, scheduling, billing, and granular role permissions.',
      deliverables: ['Role-Based Access Control (RBAC)', 'Automated Invoicing & Billing', 'REST/GraphQL Microservices', 'Full IP Code Ownership'],
      icon: Layers,
      accent: 'border-sky-500/30 text-sky-400',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-16 bg-grid-pattern">
      {/* Hero */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>Integrated Architectures</span>
        </div>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          Digital Solutions & Platforms
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Comprehensive, production-grade solutions engineered to modernize operations, automate routine processes, and scale digital products.
        </p>
      </div>

      {/* Solutions 3D Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {solutions.map((sol) => {
          const Icon = sol.icon;
          return (
            <Card3D
              key={sol.id}
              maxTilt={6}
              glareOpacity={0.2}
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-8 flex flex-col justify-between backdrop-blur-xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-cyan-400">{sol.badge}</span>
                    <div className={`p-2.5 rounded-xl border bg-slate-900/60 ${sol.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-3">
                    {sol.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {sol.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-800/60">
                    <div className="text-xs font-mono text-slate-400 mb-2 uppercase tracking-wide">
                      Core Deliverables:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {sol.deliverables.map((item, i) => (
                        <div key={i} className="text-xs text-slate-300 flex items-center gap-1.5">
                          <span className="text-cyan-400 font-bold">•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                  <button
                    onClick={() => navigate('/contact')}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Request Solution Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Card3D>
          );
        })}
      </div>

      {/* Cross-system Architecture Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-[#070b20]/90 p-8 sm:p-10 text-center max-w-4xl mx-auto space-y-4 backdrop-blur-xl">
        <h3 className="text-2xl font-bold text-white">Need a multi-system integrated platform?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          From connecting legacy SQL databases with modern React dashboards to implementing edge webhooks for automated billing, we build reliable bridges across your technology stack.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer font-bold"
        >
          <span>Discuss Architectural Requirements</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
