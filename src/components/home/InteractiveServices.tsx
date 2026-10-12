import React, { useState } from 'react';
import {
  Cpu,
  Globe,
  Smartphone,
  Layers,
  Zap,
  ShoppingBag,
  Palette,
  Wrench,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Card3D } from '../motion/Card3D';

interface InteractiveServicesProps {
  navigate: (path: string) => void;
}

export const InteractiveServices: React.FC<InteractiveServicesProps> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<string>('ai');

  const services = [
    {
      id: 'ai',
      title: 'AI & Intelligent Systems',
      category: 'Artificial Intelligence',
      slug: 'ai-chatbot-development',
      icon: Cpu,
      color: 'from-violet-500 to-indigo-600',
      badgeColor: 'text-violet-400 bg-violet-950/60 border-violet-800/40',
      description:
        'Enterprise RAG knowledge bases, contextual assistants, automated invoice extraction, and zero-data-retention APIs engineered with deterministic guardrails.',
      stats: '18ms P99 Latency',
      highlights: [
        'Retrieval-Augmented Generation (RAG) vector index',
        'Private context boundaries with 0% public training leakage',
        'Function calling connecting to CRM & payment webhooks',
        'Multi-model fallback routing (Gemini, Claude, DeepSeek)',
      ],
      previewSnippet: `// NexFix AI Agent Initialization
const agent = new NexIntelligentAgent({
  grounding: 'vector://knowledge_base',
  privacy: 'ZERO_RETENTION',
  schemaGuaranteed: true
});`,
    },
    {
      id: 'web',
      title: 'Website Development',
      category: 'Digital Experience',
      slug: 'business-websites',
      icon: Globe,
      color: 'from-cyan-500 to-blue-600',
      badgeColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/40',
      description:
        'High-authority corporate web platforms, landing pages, and responsive portals engineered with sub-second paint times and WCAG AA accessibility.',
      stats: '99+ Lighthouse Target',
      highlights: [
        'React 19 & Next.js SSR / Edge caching architecture',
        'Core Web Vitals green threshold guarantee (INP & LCP)',
        'Headless CMS content publishing pipelines',
        'Comprehensive technical SEO & Schema.org JSON-LD',
      ],
      previewSnippet: `// Edge Performance Baseline
export const config = { runtime: 'edge' };
export default async function Page() {
  return <SubSecondPlatform ssrCached={true} />;
}`,
    },
    {
      id: 'mobile',
      title: 'Android & Web Applications',
      category: 'Mobile Engineering',
      slug: 'android-application-development',
      icon: Smartphone,
      color: 'from-blue-500 to-indigo-600',
      badgeColor: 'text-blue-400 bg-blue-950/60 border-blue-800/40',
      description:
        'Native Android Kotlin applications and installable Progressive Web Apps featuring offline SQLite synchronization, biometric security, and fluid touch mechanics.',
      stats: '60/120 FPS Fluid Gestures',
      highlights: [
        'Kotlin & Jetpack Compose native architectures',
        'Offline-first local database replication (Room & SQLite)',
        'Biometric authentication & Google Play compliance',
        'Service Worker caching with background job queues',
      ],
      previewSnippet: `// Android Compose Surface
@Composable
fun NexMobileView() {
  OfflineFirstDatabase(cacheMode = CachePolicy.AGGRESSIVE)
}`,
    },
    {
      id: 'software',
      title: 'Custom Software & SaaS',
      category: 'Enterprise Engineering',
      slug: 'custom-business-software',
      icon: Layers,
      color: 'from-sky-500 to-cyan-600',
      badgeColor: 'text-sky-400 bg-sky-950/60 border-sky-800/40',
      description:
        'Custom enterprise ERP systems, automated billing, scheduling, and multi-tenant SaaS platforms replacing bloated off-the-shelf software subscriptions.',
      stats: '100% IP Ownership',
      highlights: [
        'Granular Attribute-Based & Role-Based Access Control',
        'Automated PDF invoice generation & billing schedulers',
        'Document and relational database architectures',
        'Documented REST & GraphQL microservice APIs',
      ],
      previewSnippet: `// Enterprise RBAC Enforcement
function verifyPermission(role: Role, perm: Permission) {
  return checkZeroTrustPolicy(role, perm);
}`,
    },
    {
      id: 'automation',
      title: 'Workflow Automation',
      category: 'System Integration',
      slug: 'business-workflow-automation',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800/40',
      description:
        'Resilient webhook listeners, data sync bridges, and automated notification engines that connect CRM, inventory, and accounting without manual data entry.',
      stats: 'Zero Manual Entry',
      highlights: [
        'Idempotent webhook pipelines with dead-letter queue retry',
        'Real-time data synchronization across sales and support',
        'Custom Zapier / Make / API bridge integration scripts',
      ],
      previewSnippet: `// Autonomous Event Pipeline
webhookRouter.on('invoice.paid', async (tx) => {
  await syncLedger(tx);
  await notifyFulfillment(tx);
});`,
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Solutions',
      category: 'Commerce Architecture',
      slug: 'ecommerce-stores',
      icon: ShoppingBag,
      color: 'from-emerald-500 to-teal-600',
      badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/40',
      description:
        'Headless digital storefronts, multi-currency checkout funnels, and real-time inventory management engineered to minimize transaction friction.',
      stats: 'PCI Compliant',
      highlights: [
        'Faceted instant product catalog filtering',
        'Stripe & multi-gateway secure payment integration',
        'Automated warehouse inventory decrement hooks',
      ],
      previewSnippet: `// Headless Cart Synchronization
const cart = await checkout.createSession({
  items: validatedCart,
  security: 'PCI_DSS_LEVEL_1'
});`,
    },
    {
      id: 'design',
      title: 'UI/UX & Digital Design',
      category: 'Creative Design',
      slug: 'ui-ux-design',
      icon: Palette,
      color: 'from-pink-500 to-violet-600',
      badgeColor: 'text-pink-400 bg-pink-950/60 border-pink-800/40',
      description:
        'Human-centric design systems crafted with visual restraint, accessible color tokens, fluid typography, and interactive component specifications.',
      stats: 'Figma Auto-Layout Tokens',
      highlights: [
        'Design systems with atomic component variants',
        'Interactive Figma prototypes and motion specifications',
        'WCAG AA accessible contrast ratio auditing',
      ],
      previewSnippet: `// Design System Tokens
const tokens = {
  radius: '0.75rem',
  contrastRatio: '>= 4.5:1',
  elevation: 'single-surface'
};`,
    },
    {
      id: 'support',
      title: 'Technical Support',
      category: 'Maintenance & Ops',
      slug: 'website-troubleshooting',
      icon: Wrench,
      color: 'from-slate-400 to-slate-600',
      badgeColor: 'text-slate-300 bg-slate-900 border-slate-700',
      description:
        'Emergency bug triage, server crash investigation, SSL restoration, and proactive monthly security patching to keep mission-critical software operational.',
      stats: '24h Incident Triage',
      highlights: [
        'Root cause debugging for runtime 500 errors',
        'Database migration rollback & state recovery',
        'Server performance profiling and CDN tuning',
      ],
      previewSnippet: `// Incident Triage Log
auditLog.record('Incident resolved in 42 minutes.');`,
    },
  ];

  const activeService = services.find((s) => s.id === activeTab) || services[0];
  const ActiveIcon = activeService.icon;

  return (
    <div className="space-y-8">
      {/* Category selector pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {services.map((srv) => {
          const Icon = srv.icon;
          const isSelected = activeTab === srv.id;
          return (
            <button
              key={srv.id}
              onClick={() => setActiveTab(srv.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer select-none ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 scale-[1.02]'
                  : 'bg-[#060918] text-slate-400 hover:text-white hover:bg-slate-800/60 border border-slate-800/80'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{srv.title.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Interactive Hero Card for Active Service */}
      <Card3D maxTilt={6} glareOpacity={0.2} className="w-full">
        <div className="relative rounded-2xl border border-cyan-500/30 bg-[#070b20]/90 p-6 sm:p-10 backdrop-blur-xl">
          {/* Ambient luminous glow */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className={`text-xs font-mono px-2.5 py-1 rounded-md border ${activeService.badgeColor}`}>
                  {activeService.category}
                </span>
                <span className="text-xs font-mono text-cyan-400">
                  {activeService.stats}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-400">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <span>{activeService.title}</span>
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeService.description}
              </p>

              <div className="space-y-2 pt-2">
                {activeService.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate(`/services/${activeService.slug}`)}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Service Blueprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate(`/contact?service=${encodeURIComponent(activeService.title)}`)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-xl transition-colors cursor-pointer"
                >
                  Request Technical Quote
                </button>
              </div>
            </div>

            {/* Right Column: Code Simulation & Visual Architecture */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800/90 bg-[#040612] p-5 shadow-2xl font-mono text-xs space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
                    <span>live_architecture.ts</span>
                  </span>
                  <span>ESNext</span>
                </div>

                <pre className="text-slate-300 overflow-x-auto text-[11px] leading-relaxed select-text">
                  <code>{activeService.previewSnippet}</code>
                </pre>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Architecture Quality: Production-Ready</span>
                  <span className="text-emerald-400">100% Tested</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card3D>
    </div>
  );
};
