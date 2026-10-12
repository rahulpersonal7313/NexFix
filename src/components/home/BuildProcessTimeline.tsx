import React, { useState } from 'react';
import { Search, Compass, Code, ShieldCheck, Rocket, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const BuildProcessTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      step: '01',
      title: 'Discover & Architect',
      icon: Search,
      timeframe: 'Days 1–5',
      summary: 'Deep-dive feasibility audit, database schema modeling, user journeys, and technical constraints.',
      checklist: [
        'Stakeholder technical requirements gathering',
        'Entity relationship diagrams & Firestore blueprint',
        'Fixed proposal & milestone roadmap delivery',
      ],
    },
    {
      step: '02',
      title: 'Design System & UX',
      icon: Compass,
      timeframe: 'Days 6–12',
      summary: 'Crafting responsive screen mockups, accessible WCAG tokens, and interactive micro-interaction specs.',
      checklist: [
        'Component hierarchy & atomic design tokens',
        'Interactive Figma prototype validation',
        'High-fidelity assets & dark-mode styling',
      ],
    },
    {
      step: '03',
      title: 'Full-Stack Build',
      icon: Code,
      timeframe: 'Sprints 1–3',
      summary: 'Writing clean, typed TypeScript modules with continuous staging demos and automated CI/CD checks.',
      checklist: [
        'Frontend React/Next.js component implementation',
        'Secure API routes, Firestore rules & webhook integrations',
        'Weekly staging builds for client testing',
      ],
    },
    {
      step: '04',
      title: 'Hardened Security & QA',
      icon: ShieldCheck,
      timeframe: 'Pre-Rollout',
      summary: 'End-to-end regression testing, penetration testing against the Dirty Dozen vectors, and Core Web Vitals checks.',
      checklist: [
        'ABAC security rules audit & penetration verification',
        'Lighthouse performance & mobile throttling benchmarks',
        'Cross-browser & narrow Android device testing',
      ],
    },
    {
      step: '05',
      title: 'Zero-Downtime Launch',
      icon: Rocket,
      timeframe: 'Go-Live Day',
      summary: 'Domain DNS routing, production database synchronization, SSL certificate generation, and live monitoring.',
      checklist: [
        'Production environment variable verification',
        'Zero-downtime DNS propagation & CDN edge warming',
        'Complete repository and IP code handover',
      ],
    },
    {
      step: '06',
      title: 'Support & Evolution',
      icon: HeartHandshake,
      timeframe: 'Ongoing Retention',
      summary: 'Proactive dependency updates, monthly performance profiling, SLA incident triage, and iterative feature sprints.',
      checklist: [
        '30-day post-launch warranty bug resolution',
        'Proactive security vulnerability monitoring',
        'Guaranteed uptime incident response times',
      ],
    },
  ];

  const current = steps[activeStep];
  const CurrentIcon = current.icon;

  return (
    <div className="space-y-8">
      {/* Step Buttons Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.step}
              onClick={() => setActiveStep(idx)}
              className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer select-none flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-500/60 bg-gradient-to-b from-cyan-950/60 to-indigo-950/40 shadow-lg shadow-cyan-950/30'
                  : 'border-slate-800 bg-[#060918]/80 hover:bg-[#080d24] text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-mono font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`}>
                  {s.step}
                </span>
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`} />
              </div>
              <div className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                {s.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Step Showcase */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/60">
              <CurrentIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-cyan-400">Step {current.step}</div>
              <h3 className="text-xl font-bold text-white">{current.title}</h3>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 self-start sm:self-auto">
            Timeline Target: {current.timeframe}
          </span>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed mb-6">
          {current.summary}
        </p>

        <div className="space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Milestone Checklist & Acceptance Criteria:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {current.checklist.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#040614] border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
