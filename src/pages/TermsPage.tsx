import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8 text-slate-300 text-sm leading-relaxed">
      <div className="border-b border-slate-800 pb-6">
        <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
          Legal Agreement
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mt-2 font-mono">
          Last Updated: January 1, 2026 · NexFix Technologies
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">1. Scope of Services</h2>
        <p>
          NexFix provides digital solutions, custom software engineering, web application development, mobile applications, and AI integrations. Specific deliverables, delivery milestones, and costs are formalized through dedicated Statements of Work (SOW).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">2. Intellectual Property Ownership</h2>
        <p>
          Unless explicitly agreed otherwise in a customized enterprise agreement, upon full payment for custom software deliverables, all rights, title, and ownership of the customized client code, custom designs, and database schemas transfer completely to the client. Pre-existing open-source libraries or NexFix framework utilities remain governed by their applicable licenses.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">3. NexFix Product Ecosystem</h2>
        <p>
          Proprietary NexFix software products (including Snatch by NexFix, NexGPT, and NexDrive) are licensed subject to their individual end-user terms and verified release statuses. Download and usage of preview/beta releases are provided on an as-is basis.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-white">4. Warranty and Support</h2>
        <p>
          Custom client deliverables include a standard 30-day post-launch warranty covering defect remediation against verified milestone specifications. Post-warranty updates and server infrastructure management are governed by active SLA retainers.
        </p>
      </section>
    </div>
  );
};
