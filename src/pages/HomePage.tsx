import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Layers,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Shield,
  Zap,
  Terminal,
  Code2,
  Database,
  Lock,
} from 'lucide-react';
import { TechVisual } from '../components/common/TechVisual';
import { getServices, getProducts, getProjects, getFaqs, submitEnquiry } from '../lib/storage';
import { Service, Product, Project, Faq } from '../types';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // Quick Enquiry Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceChoice, setServiceChoice] = useState('Website Development');
  const [description, setDescription] = useState('');
  const [contactMethod, setContactMethod] = useState<'email' | 'phone' | 'whatsapp'>('email');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      const [s, p, proj, f] = await Promise.all([
        getServices(),
        getProducts(),
        getProjects(),
        getFaqs(),
      ]);
      setServices(s.filter((item) => item.published && item.featured).slice(0, 4));
      setProducts(p.filter((item) => item.published).slice(0, 3));
      setProjects(proj.filter((item) => item.published && item.featured).slice(0, 3));
      setFaqs(f.filter((item) => item.published).slice(0, 5));
    }
    loadData();
  }, []);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setSubmitting(true);

    const res = await submitEnquiry({
      fullName,
      email,
      service: serviceChoice,
      description,
      preferredContact: contactMethod,
    });

    setSubmitting(false);
    if (res.success) {
      setSubmitSuccess(`Enquiry submitted successfully (Ref: #${res.id.slice(-6)}). Our engineering team will review and reply promptly.`);
      setFullName('');
      setEmail('');
      setDescription('');
    } else {
      setSubmitError(res.error || 'Failed to submit enquiry. Please check required fields.');
    }
  };

  const capabilities = [
    {
      title: 'Websites & Portals',
      description: 'Sub-second corporate sites, high-converting landing pages, and responsive client portals.',
      icon: Globe,
      path: '/services',
      accent: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-400',
    },
    {
      title: 'Mobile Applications',
      description: 'Android native, cross-platform apps, and lightweight installable Progressive Web Apps.',
      icon: Smartphone,
      path: '/apps',
      accent: 'border-indigo-500/30 bg-indigo-950/20 text-indigo-400',
    },
    {
      title: 'AI & Intelligent Systems',
      description: 'Custom RAG assistants, private knowledge chatbots, automated document synthesis.',
      icon: Cpu,
      path: '/services/ai-chatbot-development',
      accent: 'border-violet-500/30 bg-violet-950/20 text-violet-400',
    },
    {
      title: 'Custom Software & SaaS',
      description: 'Internal ERP systems, automated billing pipelines, inventory engines, and API architectures.',
      icon: Layers,
      path: '/services/custom-business-software',
      accent: 'border-sky-500/30 bg-sky-950/20 text-sky-400',
    },
  ];

  const workflowSteps = [
    { step: '01', title: 'Discover', desc: 'Map technical feasibility, database models, and commercial constraints.' },
    { step: '02', title: 'Design', desc: 'Craft clean UI tokens, accessible color palettes, and interactive prototypes.' },
    { step: '03', title: 'Develop', desc: 'Write clean, maintainable code with strict TypeScript and modern toolchains.' },
    { step: '04', title: 'Test', desc: 'Run end-to-end security audits, Core Web Vitals profiling, and edge test cases.' },
    { step: '05', title: 'Launch', desc: 'Deploy to cloud infrastructure with zero downtime and verified SSL/DNS.' },
    { step: '06', title: 'Support', desc: 'Continuous performance health checks, dependency upgrades, and iterative updates.' },
  ];

  const techStack = [
    { name: 'React 19 & Next.js', category: 'Frontend' },
    { name: 'TypeScript', category: 'Language' },
    { name: 'Kotlin & Android SDK', category: 'Mobile' },
    { name: 'Node.js & Python', category: 'Backend' },
    { name: 'Firebase & Firestore', category: 'Cloud Database' },
    { name: 'PostgreSQL & SQL', category: 'Relational DB' },
    { name: 'Tailwind CSS', category: 'Styling' },
    { name: 'REST & GraphQL', category: 'APIs' },
  ];

  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      {/* 1 & 2. HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 lg:pt-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Proposition */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Brand statement kicker (Unboxed text) */}
              <div className="text-xs font-medium text-cyan-400 tracking-wide uppercase">
                Turning Ideas Into Intelligent Digital Solutions
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                Build Smarter. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400">
                  Create Beyond Limits.
                </span>
              </h1>

              {/* Supporting text */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                From powerful websites and mobile applications to intelligent AI solutions and custom software, NexFix helps transform ideas into practical digital experiences.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => navigate('/contact')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate('/solutions')}
                  className="px-6 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Our Solutions</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              {/* Verifiable capability checklist */}
              <div className="pt-6 border-t border-slate-800/80 flex flex-wrap gap-y-2 gap-x-6 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>100% IP & Code Ownership</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Zero-Leakage AI Guardrails</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Sub-Second Performance Standard</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Asset */}
            <div className="lg:col-span-5 flex justify-center">
              <TechVisual variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-800 pb-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Core Technology Capabilities
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Engineered disciplines supporting enterprise transformation and consumer software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                onClick={() => navigate(cap.path)}
                className="group relative rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 hover:border-cyan-500/50 transition-all hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`inline-flex p-3 rounded-xl border mb-5 ${cap.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-400">
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FEATURED SERVICES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800 pb-4 mb-8 gap-4">
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              Engineering Catalogue
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Featured Services
            </h2>
          </div>
          <button
            onClick={() => navigate('/services')}
            className="text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All 15+ Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              onClick={() => navigate(`/services/${srv.slug}`)}
              className="group rounded-2xl border border-slate-800/80 bg-[#080d24]/60 p-6 sm:p-7 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400 mb-3">
                  <span>{srv.category}</span>
                  <span className="font-mono text-slate-500">Verified Delivery</span>
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {srv.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {srv.shortDescription}
                </p>
                <div className="mt-4 space-y-1.5">
                  {srv.benefits.slice(0, 2).map((benefit, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 group-hover:text-cyan-400">
                <span>View Details & Pricing Scope</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. NEXFIX PRODUCT ECOSYSTEM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800 pb-4 mb-8 gap-4">
          <div>
            <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
              Proprietary Technology
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              NexFix Product Ecosystem
            </h2>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Browse Full Product Ecosystem</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="rounded-2xl border border-slate-800/80 bg-[#080d24]/80 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Visual Card Header */}
                <div className="mb-5">
                  <TechVisual
                    variant={
                      prod.slug === 'snatch'
                        ? 'product_snatch'
                        : prod.slug === 'nexgpt'
                        ? 'product_nexgpt'
                        : prod.slug === 'nexdrive'
                        ? 'product_nexdrive'
                        : 'compact'
                    }
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span>{prod.category}</span>
                  <span className="font-mono text-slate-400">{prod.status}</span>
                </div>

                <h3 className="text-lg font-bold text-white">
                  {prod.name}
                </h3>
                <p className="text-xs text-cyan-400 mt-0.5">
                  {prod.tagline}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {prod.description}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-800/60">
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">Platforms Supported:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {prod.platforms.map((p) => (
                      <span key={p} className="text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between gap-3">
                <button
                  onClick={() => navigate(`/products/${prod.slug}`)}
                  className="text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  Product Details
                </button>

                {prod.verifiedDownloadUrl ? (
                  <a
                    href={prod.verifiedDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
                  >
                    <span>Official Release</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-amber-400/90 bg-amber-950/30 px-2 py-1 rounded border border-amber-900/40">
                    {prod.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. VERIFIED PORTFOLIO CASE STUDIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800 pb-4 mb-8 gap-4">
          <div>
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              Real-World Impact
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Selected Portfolio Projects
            </h2>
          </div>
          <button
            onClick={() => navigate('/portfolio')}
            className="text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Explore All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => navigate(`/portfolio/${proj.slug}`)}
              className="group rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-7 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span>{proj.clientType}</span>
                  <span className="font-mono text-slate-500">{proj.category}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {proj.summary}
                </p>

                {/* Measurable outcomes */}
                <div className="mt-4 pt-4 border-t border-slate-800/60 space-y-2">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wide">
                    Verifiable Outcomes:
                  </div>
                  {proj.outcomes.slice(0, 2).map((outcome, i) => (
                    <div key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">›</span>
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                {proj.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono bg-slate-900/90 text-slate-400 border border-slate-800 px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. HOW WE WORK: DISCOVER -> DESIGN -> DEVELOP -> TEST -> LAUNCH -> SUPPORT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-800 pb-4 mb-8">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            Disciplined Delivery
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
            How We Work
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            A transparent six-stage software engineering lifecycle designed to eliminate surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflowSteps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-800/80 bg-[#080d24]/50 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl font-mono font-bold text-cyan-400/80 mb-3">
                  {s.step}
                </div>
                <h3 className="text-base font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TECHNOLOGY CAPABILITIES & INTEGRATIONS ACTUALLY USED */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-b from-[#090e24] to-[#050814] p-8 sm:p-10">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              Technical Stack
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              Modern Standards & Verified Toolchains
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              We never inflate capability lists with unused frameworks. Every tool in our stack is actively deployed in production.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="p-4 rounded-xl border border-slate-800/80 bg-[#060919] flex flex-col justify-between"
              >
                <div className="text-xs text-slate-500 font-mono">{tech.category}</div>
                <div className="text-sm font-semibold text-white mt-2">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE NEXFIX */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-800 pb-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Why Choose NexFix
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Pragmatic, verifiable commitments that separate our engineering team from generic agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 space-y-4">
            <div className="p-3 w-fit rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">100% Client Code Ownership</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              No proprietary vendor lock-in or recurring per-seat agency licensing. All custom code, schemas, and assets are completely yours.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 space-y-4">
            <div className="p-3 w-fit rounded-xl bg-violet-950/50 border border-violet-800/50 text-violet-400">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Enterprise AI Privacy</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              We implement zero-data-retention APIs and isolated vector partitions. Your internal company documents are never used for public training.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 space-y-4">
            <div className="p-3 w-fit rounded-xl bg-indigo-950/50 border border-indigo-800/50 text-indigo-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white">Sub-Second Performance</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Websites and applications are benchmarked on throttled mobile connections to ensure instant response times and Core Web Vitals health.
            </p>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-800 pb-4 mb-8">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            Common Inquiries
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-slate-800 bg-[#080d24]/60 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 text-sm font-semibold text-white hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="text-slate-400 text-lg font-mono">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 bg-[#060a1d]/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. STRONG FINAL PROJECT-ENQUIRY SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0c1333] via-[#080d24] to-[#040612] p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Start a Conversation
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Ready to transform your ideas into practical digital solutions?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tell us about your project requirements. Our senior engineering team will evaluate your scope and respond with an architectural assessment and timeline within 24 business hours.
              </p>
              <div className="pt-4 space-y-2 text-xs text-slate-400">
                <div>Direct Enquiry Email: <span className="text-white">contact@nexfix.com</span></div>
                <div>Confidentiality: Strict NDA & IP protection by default</div>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#060918]/80 p-6 sm:p-8 backdrop-blur-md">
              {submitSuccess ? (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-6 text-center space-y-3">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white">Project Enquiry Received</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{submitSuccess}</p>
                  <button
                    onClick={() => setSubmitSuccess(null)}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-950/50 border border-red-800/60 text-xs text-red-200">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Business / Personal Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Primary Service
                      </label>
                      <select
                        value={serviceChoice}
                        onChange={(e) => setServiceChoice(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      >
                        <option value="Website Development">Website Development</option>
                        <option value="AI & Intelligent Systems">AI & Intelligent Systems</option>
                        <option value="Mobile Applications">Mobile Applications (Android/PWA)</option>
                        <option value="Custom Software & SaaS">Custom Software & SaaS</option>
                        <option value="Digital Business Services">Digital Business Services</option>
                        <option value="Technology Support">Technology Support</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">
                        Preferred Contact
                      </label>
                      <select
                        value={contactMethod}
                        onChange={(e) => setContactMethod(e.target.value as any)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      >
                        <option value="email">Email</option>
                        <option value="phone">Phone</option>
                        <option value="whatsapp">WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Project Description * (minimum 10 characters)
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Briefly describe your objectives, target timeline, or existing technical setup..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 rounded-xl shadow-md shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{submitting ? 'Submitting Enquiry...' : 'Submit Project Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
