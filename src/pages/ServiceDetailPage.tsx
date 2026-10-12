import React, { useState, useEffect } from 'react';
import { getServiceBySlug } from '../lib/storage';
import { Service } from '../types';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

interface ServiceDetailPageProps {
  slug: string;
  navigate: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, navigate }) => {
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getServiceBySlug(slug).then((s) => {
      setService(s);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <div className="text-sm font-mono text-cyan-400">Loading service specifications...</div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Service Not Found</h2>
        <p className="text-slate-400 text-sm">The requested service specification could not be located or has been archived.</p>
        <button
          onClick={() => navigate('/services')}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg"
        >
          Return to Services Catalogue
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Breadcrumb / Back */}
      <button
        onClick={() => navigate('/services')}
        className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to All Services</span>
      </button>

      {/* Hero Header */}
      <div className="space-y-4 border-b border-slate-800 pb-8">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          {service.category}
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          {service.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          {service.fullDescription || service.shortDescription}
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <button
            onClick={() => navigate(`/contact?service=${encodeURIComponent(service.title)}`)}
            className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md shadow-cyan-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Start a Project with this Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-500">
            Status: {service.published ? 'Available for New Projects' : 'Capacity Reserved'}
          </span>
        </div>
      </div>

      {/* Grid: Business Benefits & Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Business Benefits */}
        <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Business Benefits</h2>
          <ul className="space-y-3">
            {service.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Features */}
        <div className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-semibold text-white">Engineering Features</h2>
          <ul className="space-y-3">
            {service.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Suitable Customers */}
      {service.targetAudience && (
        <div className="rounded-2xl border border-slate-800/80 bg-[#080d24]/60 p-6 sm:p-8">
          <h2 className="text-base font-semibold text-white mb-2">Suitable Customers & Teams</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {service.targetAudience}
          </p>
        </div>
      )}

      {/* Delivery Process */}
      {service.deliveryProcess && service.deliveryProcess.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Delivery Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.deliveryProcess.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-800/80 bg-[#060a1c] p-5 space-y-2"
              >
                <div className="text-xs font-mono font-bold text-cyan-400">
                  Step 0{step.step}
                </div>
                <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Service FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <span>Service Inquiries</span>
          </h2>
          <div className="space-y-3">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-[#070b1e] p-5 space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{faq.question}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Final Action */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-slate-900/60 p-8 text-center space-y-4">
        <h3 className="text-xl font-bold text-white">Ready to deploy {service.title}?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Contact our technical team for a detailed scope review, technical milestones, and transparent milestone estimates.
        </p>
        <button
          onClick={() => navigate(`/contact?service=${encodeURIComponent(service.title)}`)}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Initiate Project Enquiry</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
