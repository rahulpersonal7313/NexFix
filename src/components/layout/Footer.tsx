import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060f] text-slate-400 text-sm">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-left text-xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white font-black text-xs">
                N
              </div>
              <span>NexFix</span>
            </button>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Turning Ideas Into Intelligent Digital Solutions. Engineered for speed, stability, and measurable business growth.
            </p>
            <div className="pt-2 text-xs text-slate-500 space-y-1">
              <div>Inquiries: <a href="mailto:contact@nexfix.com" className="text-cyan-400 hover:underline">contact@nexfix.com</a></div>
              <div>Operating globally with modern cloud delivery</div>
            </div>
          </div>

          {/* Solutions & Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Solutions & Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/services')} className="hover:text-cyan-400 transition-colors">
                  Web Development
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/ai-chatbot-development')} className="hover:text-cyan-400 transition-colors">
                  AI & Intelligent Systems
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/apps')} className="hover:text-cyan-400 transition-colors">
                  Mobile & Android Apps
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/custom-business-software')} className="hover:text-cyan-400 transition-colors">
                  Custom Business Software
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/services/business-workflow-automation')} className="hover:text-cyan-400 transition-colors">
                  Workflow Automation
                </button>
              </li>
            </ul>
          </div>

          {/* Ecosystem Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              NexFix Ecosystem
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/products/snatch')} className="hover:text-cyan-400 transition-colors">
                  Snatch by NexFix
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products/nexgpt')} className="hover:text-cyan-400 transition-colors">
                  NexGPT Assistant
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products/nexdrive')} className="hover:text-cyan-400 transition-colors">
                  NexDrive Cloud
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/products')} className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  <span>Product Catalogue</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/portfolio')} className="hover:text-cyan-400 transition-colors">
                  Verified Case Studies
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-cyan-400 transition-colors">
                  About NexFix
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pricing')} className="hover:text-cyan-400 transition-colors">
                  Pricing & Estimates
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/faq')} className="hover:text-cyan-400 transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">
                  Contact & Project Enquiry
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="text-slate-500 hover:text-slate-300 transition-colors">
                  Administrator Portal
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} NexFix Technologies. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/privacy-policy')} className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => navigate('/terms')} className="hover:text-slate-400 transition-colors">
              Terms of Service
            </button>
            <button onClick={() => navigate('/admin/login')} className="hover:text-slate-400 transition-colors">
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
