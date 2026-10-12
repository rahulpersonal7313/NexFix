import React, { useState } from 'react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { isUserAdmin } from '../../lib/auth';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAdmin = isUserAdmin();

  const handleNav = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const navLinks = [
    { label: 'Services', path: '/services' },
    { label: 'Products', path: '/products' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#050814]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 text-left text-xl font-bold tracking-tight text-white hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white font-black text-sm shadow-sm shadow-cyan-500/20">
            N
          </div>
          <span>NexFix</span>
        </button>

        {/* Zone 2: 4-5 Nav Links (Single-line, whitespace-nowrap) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
            return (
              <button
                key={link.path}
                onClick={() => handleNav(link.path)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                  isActive
                    ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Plus admin status icon if logged in) */}
        <div className="flex items-center gap-3 shrink-0">
          {isAdmin && (
            <button
              onClick={() => handleNav('/admin')}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 rounded-md hover:bg-cyan-900/60 transition-colors"
              title="Admin Portal Active"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin</span>
            </button>
          )}

          <button
            onClick={() => handleNav('/contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-lg shadow-sm shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#080d21] px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNav(link.path)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPath === link.path ? 'bg-cyan-950/70 text-cyan-400' : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('/apps')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/50"
            >
              Mobile & Apps
            </button>
            <button
              onClick={() => handleNav('/pricing')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/50"
            >
              Pricing & Quotes
            </button>
            <button
              onClick={() => handleNav('/faq')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/50"
            >
              FAQ
            </button>
            {isAdmin && (
              <button
                onClick={() => handleNav('/admin')}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Admin Portal</span>
              </button>
            )}
            <div className="pt-3 border-t border-slate-800 mt-2">
              <button
                onClick={() => handleNav('/contact')}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg shadow-sm shadow-cyan-500/20"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
