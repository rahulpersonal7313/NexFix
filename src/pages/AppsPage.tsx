import React from 'react';
import { Smartphone, Zap, Shield, WifiOff, Bell, Cpu, ArrowRight } from 'lucide-react';

interface AppsPageProps {
  navigate: (path: string) => void;
}

export const AppsPage: React.FC<AppsPageProps> = ({ navigate }) => {
  const mobileFeatures = [
    {
      title: 'Offline-First SQLite / Room Persistence',
      description: 'Applications continue working when mobile devices lose connectivity. Writes are queued and synced in the background.',
      icon: WifiOff,
    },
    {
      title: 'Biometric & Hardware Authentication',
      description: 'Zero-friction biometric logins using Android BiometricPrompt and fingerprint sensors.',
      icon: Shield,
    },
    {
      title: 'Push Notifications & Background Tasks',
      description: 'Reliable message routing and low-battery background workers via Firebase Cloud Messaging and WorkManager.',
      icon: Bell,
    },
    {
      title: 'Sub-40ms Fluid Touch Interactions',
      description: 'Native gesture handling optimized for 60fps / 120fps modern OLED mobile screens without stutter.',
      icon: Zap,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
          Mobile Engineering Practice
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          Mobile Applications & Software
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          We architect resilient Android native apps, cross-platform mobile experiences, and installable Progressive Web Apps designed for real-world devices.
        </p>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mobileFeatures.map((feat) => {
          const Icon = feat.icon;
          return (
            <div
              key={feat.title}
              className="rounded-2xl border border-slate-800/80 bg-[#070b1e]/70 p-6 sm:p-8 space-y-3"
            >
              <div className="p-3 w-fit rounded-xl bg-cyan-950/50 border border-cyan-800/50 text-cyan-400">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{feat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Comparison: Native Android vs PWA */}
      <div className="rounded-3xl border border-slate-800 bg-[#080d24]/60 p-8 sm:p-10 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Native Android vs. Progressive Web Apps (PWA)</h2>
          <p className="text-sm text-slate-400 mt-1">
            We help you select the exact mobile architecture suited to your budget and target audience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-800 bg-[#060918] p-6 space-y-3">
            <h3 className="text-base font-semibold text-cyan-300">Native Android (Kotlin / Jetpack)</h3>
            <p className="text-xs text-slate-300">
              Ideal for apps requiring low-level hardware sensors, background location tracking, NFC, or full Google Play store distribution.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1 font-mono">
              <div>• Maximum graphical & CPU performance</div>
              <div>• Google Play Store discoverability</div>
              <div>• Native system integrations</div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#060918] p-6 space-y-3">
            <h3 className="text-base font-semibold text-indigo-300">Progressive Web Apps (PWAs)</h3>
            <p className="text-xs text-slate-300">
              Ideal for rapid time-to-market, consumer portals, and avoiding app store review friction or high store fee percentages.
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1 font-mono">
              <div>• Instant installation from mobile browser</div>
              <div>• Single unified cross-platform codebase</div>
              <div>• Instant continuous software updates</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-slate-900/60 p-8 text-center space-y-4">
        <h3 className="text-xl font-bold text-white">Have a mobile app concept ready to build?</h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Share your target screens and requirements with our mobile engineering team for an architectural breakdown.
        </p>
        <button
          onClick={() => navigate('/contact?service=Mobile%20Applications')}
          className="px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Start Mobile Project Enquiry</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
