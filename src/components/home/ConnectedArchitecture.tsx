import React, { useState } from 'react';
import { Lightbulb, Palette, Code2, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card3D } from '../motion/Card3D';

export const ConnectedArchitecture: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      step: '01',
      title: 'Ideas & Product Strategy',
      badge: 'Conceptual Phase',
      icon: Lightbulb,
      description: 'Transforming business objectives and user pain points into deterministic specifications, entity schemas, and measurable KPIs.',
      deliverable: 'Functional Requirement Specification (FRS)',
      color: 'text-amber-400 border-amber-500/40 bg-amber-950/30',
      terminalOutput: `STAGE 1: Scope Invariant Verification
> User Problem: Manual order reconciliation taking 4h/day
> Solution Architecture: Webhook-driven event bus
> Feasibility: PASS (99.8% automation expected)`,
    },
    {
      step: '02',
      title: 'UI/UX & Design Systems',
      badge: 'Experience Design',
      icon: Palette,
      description: 'Crafting responsive user flows, accessible contrast ratios, and complete Figma auto-layout token libraries ready for production code.',
      deliverable: 'Design System & Interactive Prototype',
      color: 'text-pink-400 border-pink-500/40 bg-pink-950/30',
      terminalOutput: `STAGE 2: Design Token Extraction
> Typography: Plus Jakarta Sans / JetBrains Mono
> Palette: Obsidian #03050c / Electric Cyan #38bdf8
> WCAG 2.1 Contrast Ratio: 7.2:1 (AAA Verified)`,
    },
    {
      step: '03',
      title: 'Full-Stack Software Engineering',
      badge: 'Core Implementation',
      icon: Code2,
      description: 'Engineering maintainable React, TypeScript, Node.js, and mobile applications with strict type safety, zero-trust security rules, and sub-second load times.',
      deliverable: 'Tested Production Codebase',
      color: 'text-cyan-400 border-cyan-500/40 bg-cyan-950/30',
      terminalOutput: `STAGE 3: Build Verification & Testing
> TypeScript Compiler: 0 errors emitted
> Security Rules: Fortress ABAC Verified
> Bundle Size: Optimized with route-level code splitting`,
    },
    {
      step: '04',
      title: 'AI Grounding & Autonomous Ops',
      badge: 'Intelligent Scale',
      icon: Cpu,
      description: 'Deploying custom RAG vector stores, automated data parsers, and background jobs with zero data retention and continuous health monitoring.',
      deliverable: 'Self-Sustaining Digital Platform',
      color: 'text-violet-400 border-violet-500/40 bg-violet-950/30',
      terminalOutput: `STAGE 4: Live Telemetry & Model Routing
> RAG Embeddings: Synced & partitioned
> Latency Baseline: 18ms median
> Operational State: Healthy & Autonomous`,
    },
  ];

  const current = stages[activeStage];
  const CurrentIcon = current.icon;

  return (
    <div className="space-y-8">
      {/* Stage Selector Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isSelected = activeStage === idx;
          return (
            <button
              key={stage.step}
              onClick={() => setActiveStage(idx)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer select-none flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-500/50 bg-[#09102c] shadow-xl shadow-cyan-950/30 ring-1 ring-cyan-500/40'
                  : 'border-slate-800 bg-[#060918]/80 hover:bg-[#070b20] hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-500">{stage.step}</span>
                <div className={`p-2 rounded-xl border ${stage.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-white">{stage.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{stage.badge}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Transformation Stage View */}
      <Card3D maxTilt={5} glareOpacity={0.2} className="w-full">
        <div className="rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-8 backdrop-blur-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Stage Description */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                  Transformation Lifecycle Stage {current.step}
                </span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
                <div className={`p-2 rounded-xl border ${current.color}`}>
                  <CurrentIcon className="w-5 h-5" />
                </div>
                <span>{current.title}</span>
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2 text-xs font-mono text-cyan-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Primary Deliverable: {current.deliverable}</span>
              </div>
            </div>

            {/* Simulated Live Console Log */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800 bg-[#040612] p-4 font-mono text-xs shadow-xl space-y-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-slate-500">
                  <span>pipeline_trace.log</span>
                  <span className="text-emerald-400">STAGE ACTIVE</span>
                </div>
                <pre className="text-slate-300 text-[11px] leading-relaxed whitespace-pre-wrap select-text">
                  <code>{current.terminalOutput}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </Card3D>
    </div>
  );
};
