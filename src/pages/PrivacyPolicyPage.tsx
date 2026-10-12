import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-slate-300 text-sm leading-relaxed">
      <div className="border-b border-slate-800 pb-6">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
          Legal & Compliance
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mt-2 font-mono">
          Effective Date: January 1, 2026 · NexFix Technologies
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
        <p>
          NexFix collects information you directly provide when inquiring about projects, subscribing to technical releases, or engaging our engineering team. This includes your name, email address, phone number, and project specifications.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">2. Purpose of Processing</h2>
        <p>
          Your information is used solely to respond to project enquiries, deliver architectural estimates, execute software contracts, and maintain system communications. We do not sell, rent, or trade client personal or project data with external advertising brokers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">3. Artificial Intelligence & Proprietary Data Protection</h2>
        <p>
          When developing custom AI solutions or utilizing intelligent workflows, NexFix enforces zero-retention enterprise API configurations. Client proprietary code, operational databases, and documents are never submitted into public model training datasets.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">4. Data Retention and Security</h2>
        <p>
          We employ industry-standard encryption, strict access control, and least-privilege administrative principles. Inactive lead inquiries are securely archived or purged upon request.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">5. Contact Regarding Privacy</h2>
        <p>
          For privacy inquiries or data removal requests, contact our security officer at <a href="mailto:contact@nexfix.com" className="text-cyan-400 hover:underline">contact@nexfix.com</a>.
        </p>
      </section>
    </div>
  );
};
