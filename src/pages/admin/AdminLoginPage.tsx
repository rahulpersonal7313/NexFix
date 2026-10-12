import React, { useState } from 'react';
import { loginAdmin } from '../../lib/auth';
import { Lock, Shield, ArrowRight, AlertCircle, KeyRound } from 'lucide-react';

interface AdminLoginPageProps {
  navigate: (path: string) => void;
}

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ navigate }) => {
  const [email, setEmail] = useState('rahulmahato7313@gmail.com');
  const [password, setPassword] = useState('nexfix2026!');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await loginAdmin(email, password, remember);
    setLoading(false);

    if (res.success) {
      navigate('/admin');
    } else {
      setError(res.error || 'Authentication rejected. Verify administrator credentials.');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:py-28 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 rounded-2xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400 mb-2">
          <Shield className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          NexFix Admin Portal
        </h1>
        <p className="text-xs text-slate-400">
          Authorized personnel access for content, services, and enquiry management.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#080d24]/90 p-6 sm:p-8 shadow-xl backdrop-blur-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/80 text-xs text-red-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-slate-300">
                Security Password
              </label>
              <span className="text-[11px] font-mono text-slate-500">
                Initial: nexfix2026!
              </span>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#040714] border border-slate-800 text-sm text-white focus:border-cyan-400 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded bg-slate-900 border-slate-800 text-cyan-500 focus:ring-0"
              />
              <span>Remember session</span>
            </label>
            <span className="text-slate-500 font-mono text-[11px]">RBAC Level 1</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate('/')}
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          ← Return to Public Website
        </button>
      </div>
    </div>
  );
};
