import React from 'react';
import { ArrowUpRight, ShieldCheck, Heart, Terminal, Sparkles } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="relative border-t border-cyan-500/20 bg-[#02030a] text-slate-400 text-sm overflow-hidden">
      {/* Ambient background glow in footer */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-radial-gradient opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <button
              onClick={() => navigate('/')}
              className="group flex items-center gap-3 text-left text-xl font-bold tracking-tight text-white transition-all cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-violet-600 text-white font-black text-sm shadow-md shadow-cyan-500/30 group-hover:scale-105 transition-all">
                N
              </div>
              <div>
                <span className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  NexFix
                </span>
                <span className="block text-[10px] font-mono tracking-widest uppercase text-cyan-400/80 -mt-1">
                  Digital Solutions
                </span>
              </div>
            </button>

            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Turning Ideas Into Intelligent Digital Solutions. Engineered for speed, stability, and measurable business growth.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1 font-mono">
              <div>Inquiries: <a href="mailto:contact@nexfix.com" className="text-cyan-400 hover:underline">contact@nexfix.com</a></div>
              <div className="text-slate-500">Global Cloud Engineering Practice · Sub-Second Standards</div>
            </div>
          </div>

          {/* Solutions & Services */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 mb-3.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
              <span>Solutions & Services</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/services')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Web Development
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/ai-chatbot-development')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  AI & Intelligent Systems
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/apps')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Mobile & Android Apps
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/custom-business-software')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Custom Software & SaaS
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/business-workflow-automation')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Workflow Automation
                </button>
              </li>
            </ul>
          </div>

          {/* Ecosystem Products */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 mb-3.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 inline-block" />
              <span>Ecosystem Products</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/products/snatch')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Snatch by NexFix
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products/nexgpt')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  NexGPT Assistant
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products/nexdrive')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  NexDrive Cloud
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products')} className="hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer">
                  <span>Product Catalogue</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/portfolio')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Verified Case Studies
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 mb-3.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 inline-block" />
              <span>Company</span>
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  About NexFix
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pricing')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Pricing & Estimates
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/faq')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-300 transition-colors cursor-pointer text-left">
                  Contact & Project Enquiry
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer text-left">
                  Administration Console
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} NexFix Technologies. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/privacy-policy')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => navigate('/terms')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Terms of Service
            </button>
            <button onClick={() => navigate('/admin/login')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
