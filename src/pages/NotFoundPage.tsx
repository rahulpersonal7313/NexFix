import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

interface NotFoundPageProps {
  navigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigate }) => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:py-32 text-center space-y-6">
      <div className="text-4xl font-mono font-bold text-cyan-400">404</div>
      <h1 className="text-3xl font-bold tracking-tight text-white">
        Resource Not Found
      </h1>
      <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
        The route you requested could not be resolved in the NexFix application directory.
      </p>
      <div className="pt-2 flex justify-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 rounded-lg shadow-sm hover:scale-105 transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </button>
        <button
          onClick={() => navigate('/services')}
          className="px-5 py-2.5 text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
        >
          Explore Services
        </button>
      </div>
    </div>
  );
};
