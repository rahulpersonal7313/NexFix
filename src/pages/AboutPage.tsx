import React from 'react';
import { ArrowRight, CheckCircle2, Shield, Code2, Cpu, Globe, Users } from 'lucide-react';

interface AboutPageProps {
  navigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Brand Statement Header */}
      <div className="space-y-4 border-b border-slate-800 pb-10">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          About NexFix Technologies
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
          Turning Ideas Into Intelligent Digital Solutions.
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          NexFix is a digital solutions, AI, applications, and technology brand. We design, engineer, and deploy practical software architectures that solve complex business bottlenecks and elevate user experiences.
        </p>
      </div>

      {/* Core Principles */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Our Engineering Principles</h2>
          <p className="text-sm text-slate-400 mt-1">
            We avoid generic agency tropes and focus on verifiable code quality, security, and measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Function First</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every interactive control, database query, and API route must serve a concrete operational purpose. No superficial bloatware.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-violet-950/50 border border-violet-800/50 text-violet-400">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Intelligent & Guarded AI</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We deploy foundational models with strict vector boundaries, schema outputs, and zero-data-retention to safeguard corporate confidentiality.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 space-y-3">
            <div className="p-3 w-fit rounded-xl bg-indigo-950/50 border border-indigo-800/50 text-indigo-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Complete IP Independence</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our clients own their repositories, database migrations, and designs in full upon delivery, without hidden licensing lock-in.
            </p>
          </div>
        </div>
      </div>

      {/* Scope of Practice */}
      <div className="rounded-2xl border border-slate-800 bg-[#080d24]/60 p-8 sm:p-10 space-y-6">
        <h2 className="text-xl font-bold text-white">Beyond Web Development</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          NexFix is not merely a website development or computer repair outfit. We operate as a full-spectrum digital technology partner providing:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>AI Reasoning & Retrieval-Augmented Generation (RAG) Engines</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>Native Android & Progressive Web Applications</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>Custom Business Software, Billing Engines & ERP Workflows</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>Sub-second E-commerce Architectures & Microservices</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>Automated Cross-System Webhooks & Event Pipelines</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <span>NexFix Ecosystem Utilities (Snatch, NexGPT, NexDrive)</span>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-slate-900/60 p-8 text-center space-y-4">
        <h3 className="text-xl font-bold text-white">Let’s engineer something exceptional together.</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Reach out to our engineering team to review your technical challenges or discuss a new digital initiative.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Start a Project</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
