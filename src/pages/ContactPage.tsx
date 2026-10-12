import React, { useState, useEffect } from 'react';
import { submitEnquiry } from '../lib/storage';
import { ArrowRight, CheckCircle2, Shield, Mail, Phone, Clock, AlertCircle } from 'lucide-react';

interface ContactPageProps {
  initialService?: string;
  navigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialService, navigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Website Development');
  const [budget, setBudget] = useState('Not specified');
  const [description, setDescription] = useState('');
  const [preferredContact, setPreferredContact] = useState<'email' | 'phone' | 'whatsapp'>('email');

  // Anti-spam honeypot
  const [hpCompany, setHpCompany] = useState('');

  // States
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Spam honeypot check
    if (hpCompany.trim().length > 0) {
      // Quietly reject bot without giving debugging insight
      setSubmitting(false);
      return;
    }

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name (minimum 2 characters).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Please enter a valid business or personal email address.');
      return;
    }

    if (description.trim().length < 10) {
      setErrorMessage('Please provide at least 10 characters describing your project requirements.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await submitEnquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() ? phone.trim() : undefined,
        service,
        budget: budget !== 'Not specified' ? budget : undefined,
        description: description.trim(),
        preferredContact,
      });

      setSubmitting(false);

      if (res.success) {
        setSubmittedId(res.id);
        // Clear fields
        setFullName('');
        setEmail('');
        setPhone('');
        setDescription('');
      } else {
        setErrorMessage(res.error || 'Failed to submit enquiry. Please verify your details.');
      }
    } catch (err: any) {
      setSubmitting(false);
      setErrorMessage('A connection error occurred while submitting your enquiry. Please retry or contact contact@nexfix.com directly.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          Direct Engineering Inquiry
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Start a Project with NexFix
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Submit your project requirements, target goals, or architectural questions. Our senior engineers review every submission and deliver an actionable technical assessment within 24 business hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Context & Guarantees */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
            <h2 className="text-base font-semibold text-white">What Happens Next?</h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-cyan-400 font-bold">1.</span>
                <span>An engineering lead evaluates your technical scope and dependencies.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-cyan-400 font-bold">2.</span>
                <span>We schedule a direct scoping call or provide a detailed written proposal.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-cyan-400 font-bold">3.</span>
                <span>You receive transparent milestone timelines with fixed deliverables.</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
            <h2 className="text-base font-semibold text-white">Direct Communication Channels</h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500">Official Inquiries:</div>
                  <a href="mailto:contact@nexfix.com" className="text-white hover:text-cyan-400 transition-colors">
                    contact@nexfix.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500">Response Standard:</div>
                  <div className="text-white">Within 24 business hours</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500">Privacy & NDA:</div>
                  <div className="text-white">Confidentiality guaranteed by default</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#080d24]/80 p-6 sm:p-8 backdrop-blur-md">
          {submittedId ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-8 text-center space-y-4">
              <div className="inline-flex p-3 rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-white">Project Enquiry Confirmed</h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
                Thank you. Your project enquiry has been securely logged with Reference <span className="font-mono text-cyan-300 font-semibold">#{submittedId.slice(-6)}</span>.
              </p>
              <p className="text-xs text-slate-400">
                A member of our engineering team will follow up via your preferred contact channel shortly.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setSubmittedId(null)}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  Submit Another Project Scope
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Spam Honeypot Field (Hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <label>Company Field</label>
                <input
                  type="text"
                  tabIndex={-1}
                  value={hpCompany}
                  onChange={(e) => setHpCompany(e.target.value)}
                  autoComplete="off"
                />
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800/80 text-xs text-red-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jordan Lee"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Email Address <span className="text-cyan-400">*</span>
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
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Preferred Contact Channel
                  </label>
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone Call</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Required Service Category
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="Website Development">Website Development</option>
                    <option value="AI & Intelligent Systems">AI & Intelligent Systems</option>
                    <option value="Mobile Applications">Mobile Applications (Android/PWA)</option>
                    <option value="Custom Software & SaaS">Custom Software & SaaS</option>
                    <option value="Digital Business Services">Digital Business Services</option>
                    <option value="Technology Support">Technology Support</option>
                    <option value="Other / Comprehensive Solution">Other / Comprehensive Solution</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Estimated Budget Bracket (Optional)
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
                  >
                    <option value="Not specified">Not specified / To be determined</option>
                    <option value="Under $5,000">Under $5,000</option>
                    <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                    <option value="$15,000 - $40,000">$15,000 - $40,000</option>
                    <option value="$40,000+">$40,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Project Description & Specifications <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detail your goals, expected features, existing systems/code, or target launch deadline..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 rounded-xl shadow-md shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{submitting ? 'Transmitting Enquiry...' : 'Submit Project Enquiry'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-slate-500 pt-1">
                Your contact details are encrypted and stored in strict confidence. Never shared or sold.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
