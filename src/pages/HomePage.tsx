import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Layers,
  CheckCircle2,
  ChevronRight,
  Shield,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { EnergyCore3D } from '../components/motion/EnergyCore3D';
import { Card3D } from '../components/motion/Card3D';
import { MotionText } from '../components/motion/MotionText';
import { MotionSection } from '../components/motion/MotionSection';
import {
  fadeUp,
  fadeDown,
  fadeInLeft,
  fadeInRight,
  scaleUp,
  staggerContainer,
  staggerItem,
} from '../lib/animations';
import { ConnectedArchitecture } from '../components/home/ConnectedArchitecture';
import { InteractiveServices } from '../components/home/InteractiveServices';
import { CinematicProducts } from '../components/home/CinematicProducts';
import { BuildProcessTimeline } from '../components/home/BuildProcessTimeline';
import { getProjects, getFaqs, submitEnquiry } from '../lib/storage';
import { Project, Faq } from '../types';

interface HomePageProps {
  navigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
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
      const [proj, f] = await Promise.all([
        getProjects(),
        getFaqs(),
      ]);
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
      setSubmitSuccess(`Enquiry submitted successfully (Ref: #${res.id.slice(-6)}). Our engineering team will review and reply within 24 business hours.`);
      setFullName('');
      setEmail('');
      setDescription('');
    } else {
      setSubmitError(res.error || 'Failed to submit enquiry. Please check required fields.');
    }
  };

  const capabilities = [
    { label: 'AI Reasoning', icon: Cpu, desc: 'RAG & Custom Agents' },
    { label: 'Web Platforms', icon: Globe, desc: 'Sub-second Architecture' },
    { label: 'Mobile Software', icon: Smartphone, desc: 'Android & Offline PWAs' },
    { label: 'Custom Systems', icon: Layers, desc: 'Bespoke ERP & Microservices' },
  ];

  return (
    <div className="space-y-28 sm:space-y-36 pb-24 overflow-hidden bg-grid-pattern">
      {/* =========================================================================
          SECTION 1 — THE FUTURE STARTS HERE (CINEMATIC HERO)
          ========================================================================= */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={staggerContainer(0.12, 0.05)}
        className="relative pt-8 sm:pt-16 lg:pt-20 overflow-hidden"
      >
        {/* Ambient Top Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial-gradient pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Expressive Headline & Calls to Action */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Brand statement kicker */}
              <motion.div variants={fadeDown}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wide backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Turning Ideas Into Intelligent Digital Solutions</span>
                </div>
              </motion.div>

              {/* Expressive animated headline */}
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] text-balance"
              >
                <MotionText
                  text="Build Smarter."
                  highlightWords={['Smarter']}
                  highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300"
                />
                <br />
                <MotionText
                  text="Create Beyond Limits."
                  highlightWords={['Beyond', 'Limits']}
                  highlightClass="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-violet-400"
                />
              </motion.h1>

              {/* Supporting Copy */}
              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
              >
                From powerful websites and mobile applications to intelligent AI solutions and custom software, NexFix helps transform ideas into practical digital experiences.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => navigate('/contact')}
                  className="relative group px-7 py-4 text-sm font-semibold text-white rounded-xl shadow-xl shadow-cyan-500/25 overflow-hidden transition-all hover:scale-[1.03] active:scale-[0.98] inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 transition-all duration-300 group-hover:opacity-90" />
                  <span className="relative z-10 font-bold tracking-wide">Start a Project</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => navigate('/solutions')}
                  className="px-6 py-4 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all hover:border-cyan-500/50 inline-flex items-center gap-2 cursor-pointer shadow-lg backdrop-blur-md"
                >
                  <span>Explore Our Solutions</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </motion.div>

              {/* Staggered Capability badges */}
              <motion.div
                variants={staggerContainer(0.08, 0.1)}
                className="pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {capabilities.map((c) => {
                  const Icon = c.icon;
                  return (
                    <motion.div
                      key={c.label}
                      variants={staggerItem}
                      className="p-3 rounded-xl bg-[#060918]/80 border border-slate-800/80 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{c.label}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{c.desc}</div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Right Column: 3D Procedural Energy Core Visual */}
            <motion.div variants={fadeInRight} className="lg:col-span-5 flex justify-center">
              <EnergyCore3D />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          SECTION 2 — IDEAS BECOME REALITY (CONNECTED ARCHITECTURE)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="border-b border-slate-800/80 pb-5 mb-8">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            SECTION 02 · Integrated Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-1">
            Ideas Become Reality
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Software is not an isolated component. We connect design systems, high-performance backends, and grounded AI models into a synchronized production engine.
          </p>
        </motion.div>

        <motion.div variants={scaleUp}>
          <ConnectedArchitecture />
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          SECTION 3 — EVERYTHING DIGITAL, CONNECTED (INTERACTIVE SERVICES)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800/80 pb-5 mb-8 gap-4"
        >
          <div>
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
              SECTION 03 · Engineering Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-1">
              Everything Digital, Connected
            </h2>
          </div>
          <button
            onClick={() => navigate('/services')}
            className="text-xs sm:text-sm font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Explore All 15+ Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <motion.div variants={scaleUp}>
          <InteractiveServices navigate={navigate} />
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          SECTION 4 — MEET THE PRODUCTS (CINEMATIC PRODUCT ECOSYSTEM)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="border-b border-slate-800/80 pb-5 mb-8">
          <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
            SECTION 04 · Proprietary Software
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-1">
            Meet the Products
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Explore the NexFix ecosystem: from high-speed streaming utilities to intelligent AI assistants and zero-knowledge cloud storage.
          </p>
        </motion.div>

        <motion.div variants={scaleUp}>
          <CinematicProducts navigate={navigate} />
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          SECTION 5 — BUILT FOR REAL PROBLEMS (PORTFOLIO CASE STUDIES)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-800/80 pb-5 mb-8 gap-4"
        >
          <div>
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              SECTION 05 · Verified Production
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-1">
              Built for Real Problems
            </h2>
          </div>
          <button
            onClick={() => navigate('/portfolio')}
            className="text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Staggered Portfolio Grid */}
        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {projects.map((proj) => (
            <motion.div key={proj.id} variants={staggerItem}>
              <Card3D
                maxTilt={8}
                glareOpacity={0.2}
                onClick={() => navigate(`/portfolio/${proj.slug}`)}
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-slate-800/90 bg-[#070b20]/90 p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl">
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

                    <div className="mt-4 pt-4 border-t border-slate-800/60 space-y-1.5">
                      <div className="text-[11px] font-mono text-slate-400 uppercase">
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
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          SECTION 6 — HOW WE BUILD (ANIMATED 6-STAGE PROCESS)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="border-b border-slate-800/80 pb-5 mb-8">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            SECTION 06 · Disciplined Lifecycle
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mt-1">
            How We Build
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Transparent, repeatable software development designed to eliminate scope creep and ensure deterministic delivery.
          </p>
        </motion.div>

        <motion.div variants={scaleUp}>
          <BuildProcessTimeline />
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          SECTION 7 — START SOMETHING EXTRAORDINARY (PROJECT ENQUIRY CTA)
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scaleUp}
          className="relative rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0b1338] via-[#070b20] to-[#040612] p-8 sm:p-12 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                SECTION 07 · Direct Engagement
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Start something extraordinary with NexFix.
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Tell us about your product roadmap, digital transformation, or custom software requirements. Our senior engineering leads evaluate every submission within 24 business hours.
              </p>
              <div className="pt-4 space-y-2 text-xs text-slate-400">
                <div>Official Contact: <span className="text-white font-mono">contact@nexfix.com</span></div>
                <div>Security & NDA: <span className="text-cyan-300">Confidentiality guaranteed by default</span></div>
              </div>
            </div>

            {/* Lead Capture Form */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#060918]/85 p-6 sm:p-8 backdrop-blur-xl">
              {submitSuccess ? (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-6 text-center space-y-3">
                  <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-white">Project Scope Received</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{submitSuccess}</p>
                  <button
                    onClick={() => setSubmitSuccess(null)}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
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
                        placeholder="e.g. Jordan Morgan"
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
                        placeholder="jordan@company.com"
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
                        <option value="Workflow Automation">Workflow Automation</option>
                        <option value="E-commerce Solutions">E-commerce Solutions</option>
                        <option value="UI/UX & Digital Design">UI/UX & Digital Design</option>
                        <option value="Technical Support">Technical Support</option>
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
                        <option value="phone">Phone Call</option>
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
                    className="w-full py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 hover:opacity-95 disabled:opacity-50 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer font-bold tracking-wide"
                  >
                    <span>{submitting ? 'Transmitting Scope...' : 'Submit Project Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </MotionSection>

      {/* =========================================================================
          FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <MotionSection className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="border-b border-slate-800/80 pb-5 mb-8">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
            Technical Due Diligence
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Staggered FAQs list */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          className="space-y-4 max-w-3xl"
        >
          {faqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <motion.div
                key={faq.id}
                variants={staggerItem}
                className="rounded-xl border border-slate-800 bg-[#070b20]/70 overflow-hidden transition-colors backdrop-blur-md"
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
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 bg-[#040614]/80">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </MotionSection>
    </div>
  );
};
