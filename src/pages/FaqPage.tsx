import React, { useState, useEffect } from 'react';
import { getFaqs } from '../lib/storage';
import { Faq } from '../types';
import { HelpCircle, ArrowRight } from 'lucide-react';

interface FaqPageProps {
  navigate: (path: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ navigate }) => {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    getFaqs().then((f) => setFaqs(f.filter((item) => item.published)));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="space-y-3">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          Client Knowledge Base
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Frequently Asked Questions
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Clear answers about how we scope, engineer, test, deliver, and support digital software projects.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-xl border border-slate-800 bg-[#070b1e]/80 overflow-hidden"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 text-sm font-semibold text-white hover:text-cyan-400 transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <span className="font-mono text-slate-500 text-lg">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 bg-[#050816]/60">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#080d24]/60 p-8 text-center space-y-3">
        <h3 className="text-lg font-semibold text-white">Have a question not listed here?</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Contact our team directly. An engineer will answer your technical or scoping questions directly.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
        >
          <span>Submit a Question</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
