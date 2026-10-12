import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-cyan-500/20 bg-[#040612]/90 backdrop-blur-xl shadow-lg shadow-cyan-950/20'
          : 'border-b border-transparent bg-transparent backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: NexFix Logo Presentation */}
        <button
          onClick={() => handleNav('/')}
          className="group flex items-center gap-3 text-left text-xl font-bold tracking-tight text-white transition-all cursor-pointer select-none"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-violet-600 text-white font-black text-sm shadow-md shadow-cyan-500/30 group-hover:scale-105 group-hover:shadow-cyan-400/50 transition-all">
            <span className="relative z-10">N</span>
            <div className="absolute inset-0 rounded-xl bg-cyan-400 opacity-0 group-hover:opacity-30 blur-sm transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              NexFix
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-cyan-400/80 -mt-1 hidden sm:inline">
              Digital Solutions
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links with Animated Active Indicators */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
            return (
              <button
                key={link.path}
                onClick={() => handleNav(link.path)}
                className={`relative px-4 py-2 rounded-lg text-xs font-semibold tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Glowing Primary Action Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNav('/contact')}
            className="relative group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white rounded-xl overflow-hidden shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            {/* Animated Luminous Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 transition-all duration-300 group-hover:opacity-90" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.3)_0%,transparent_70%)] transition-opacity" />
            
            <span className="relative z-10 flex items-center gap-1.5">
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 border border-slate-800 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer with Smooth Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-cyan-500/20 bg-[#060918]/95 backdrop-blur-2xl px-5 pt-3 pb-6 shadow-2xl"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = currentPath === link.path;
                return (
                  <button
                    key={link.path}
                    onClick={() => handleNav(link.path)}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/50'
                        : 'text-slate-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />}
                  </button>
                );
              })}
              <button
                onClick={() => handleNav('/apps')}
                className="text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800/50"
              >
                Mobile Applications
              </button>
              <button
                onClick={() => handleNav('/pricing')}
                className="text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800/50"
              >
                Pricing & Scoping
              </button>
              <button
                onClick={() => handleNav('/faq')}
                className="text-left px-4 py-3 rounded-xl text-sm font-semibold text-slate-300 hover:bg-slate-800/50"
              >
                FAQ
              </button>

              <div className="pt-4 border-t border-slate-800/80 mt-2">
                <button
                  onClick={() => handleNav('/contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-xl shadow-lg shadow-cyan-500/20"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
