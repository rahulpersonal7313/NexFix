import { Service, Product, Project, Faq, SiteSettings } from '../types';

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  brandName: 'NexFix',
  brandTagline: 'Digital Solutions, AI, Applications & Technology',
  brandStatement: 'Turning Ideas Into Intelligent Digital Solutions.',
  headline: 'Build Smarter. Create Beyond Limits.',
  supportingText:
    'From powerful websites and mobile applications to intelligent AI solutions and custom software, NexFix helps transform ideas into practical digital experiences.',
  supportEmail: 'contact@nexfix.com',
  contactPhone: '+1 (800) 555-0199',
  headquarters: 'Global Technology Practice',
  socials: {
    github: 'https://github.com/nexfix-tech',
    twitter: 'https://twitter.com/nexfix_tech',
    linkedin: 'https://linkedin.com/company/nexfix',
  },
  seoTitle: 'NexFix – Digital Solutions, AI, Applications & Technology',
  seoDescription:
    'From powerful websites and mobile applications to intelligent AI solutions and custom software, NexFix helps transform ideas into practical digital experiences.',
  updatedAt: new Date().toISOString(),
};

export const INITIAL_SERVICES: Service[] = [
  // Website Development
  {
    id: 'srv-biz-web',
    slug: 'business-websites',
    title: 'Business Websites',
    category: 'Website Development',
    shortDescription:
      'High-performance corporate and commercial websites tailored to communicate authority and convert inbound demand.',
    fullDescription:
      'We architect bespoke corporate websites built with modern frameworks, rigorous semantic structures, and enterprise web standards. Every deployment is optimized for sub-second loading, responsiveness across all form factors, and accessibility compliance.',
    benefits: [
      'Sub-second first contentful paint for maximum visitor retention',
      'Engineered for search visibility and organic discoverability',
      'Full brand alignment with bespoke UI components and layout systems',
    ],
    features: [
      'Modern responsive framework architecture',
      'Headless CMS or flexible content updating pipeline',
      'WCAG AA accessible component library',
      'Integrated security headers and automated deployment pipelines',
    ],
    targetAudience: 'Growing enterprises, B2B technology companies, and professional services firms.',
    deliveryProcess: [
      { step: 1, title: 'Discovery & Wireframing', description: 'Analyze business positioning, core audiences, and user flow architectures.' },
      { step: 2, title: 'Bespoke UI Design', description: 'Develop polished component designs and design system tokens.' },
      { step: 3, title: 'Full-Stack Implementation', description: 'Code responsive web modules with performance profiling.' },
      { step: 4, title: 'Audit & Launch', description: 'Conduct end-to-end Lighthouse audits, cross-browser QA, and domain go-live.' },
    ],
    faqs: [
      { question: 'What tech stack do you recommend for business websites?', answer: 'We typically use React/Next.js or Vite with Tailwind CSS and modern static/SSR pipelines for maximum speed, security, and low hosting overhead.' },
      { question: 'Can our internal marketing team update content?', answer: 'Yes. We integrate lightweight headless CMS platforms or intuitive administrative interfaces so your team can publish updates without developer intervention.' },
    ],
    published: true,
    featured: true,
    order: 1,
  },
  {
    id: 'srv-landing-pages',
    slug: 'landing-pages',
    title: 'Landing Pages',
    category: 'Website Development',
    shortDescription:
      'Laser-focused conversion landing pages designed for product drops, marketing campaigns, and lead acquisition.',
    fullDescription:
      'Engineered strictly around user conversion funnels. We eliminate visual distraction and cognitive friction, focusing visitor attention on concrete propositions, clear evidence, and frictionless action triggers.',
    benefits: [
      'Higher conversion rates on paid search and marketing campaigns',
      'Rigorous analytics integration for precise attribution',
      'Ultra-fast delivery on CDN edge networks',
    ],
    features: [
      'Zero-fluff conversion copy architecture',
      'A/B test ready layout structure',
      'Interactive micro-interactions with low interaction latency',
      'Encrypted form submission and CRM webhook delivery',
    ],
    targetAudience: 'Product teams, campaign managers, and tech startups running customer acquisition initiatives.',
    deliveryProcess: [
      { step: 1, title: 'Proposition Definition', description: 'Map value proposition, objections, and call-to-action logic.' },
      { step: 2, title: 'Rapid Prototyping', description: 'Craft responsive landing layout with visual proof anchors.' },
      { step: 3, title: 'Integration & Tracking', description: 'Connect analytics, event tracking, and lead capture endpoints.' },
    ],
    faqs: [
      { question: 'How quickly can a custom landing page be launched?', answer: 'Typical turnaround for a fully bespoke, tested landing page is 3 to 7 business days depending on asset readiness.' },
    ],
    published: true,
    featured: false,
    order: 2,
  },
  {
    id: 'srv-ecommerce',
    slug: 'ecommerce-stores',
    title: 'E-commerce Stores',
    category: 'Website Development',
    shortDescription:
      'Scalable, secure digital commerce platforms built for smooth catalog navigation and streamlined checkout experiences.',
    fullDescription:
      'We engineer modern digital storefronts that eliminate cart abandonment and simplify catalog management. From custom Shopify and WooCommerce setups to headless commerce architectures, we ensure payment processing is secure and inventories stay synchronized.',
    benefits: [
      'Streamlined checkout flow that minimizes transaction friction',
      'Real-time inventory synchronization and automated order routing',
      'Comprehensive payment gateway integrations',
    ],
    features: [
      'Faceted catalog filtering and instant search',
      'Secure PCI-compliant payment integrations (Stripe, PayPal, Apple Pay)',
      'Automated transactional email triggers and inventory alerts',
    ],
    targetAudience: 'Direct-to-consumer brands, wholesalers, and retail operators transitioning to modern commerce.',
    deliveryProcess: [
      { step: 1, title: 'Catalog & Architecture', description: 'Map SKUs, variants, payment flows, and taxes.' },
      { step: 2, title: 'Custom Storefront Build', description: 'Build lightning-fast storefront with cart and checkout integration.' },
      { step: 3, title: 'Payment & Logistics QA', description: 'Simulate end-to-end sandbox orders, refunds, and fulfillment.' },
    ],
    faqs: [
      { question: 'Do you support custom inventory and ERP integrations?', answer: 'Yes. We routinely build API bridges connecting digital storefronts to warehouse management and ERP databases.' },
    ],
    published: true,
    featured: true,
    order: 3,
  },
  {
    id: 'srv-perf-opt',
    slug: 'performance-optimization',
    title: 'Performance Optimization & SEO',
    category: 'Website Development',
    shortDescription:
      'Deep technical audits, Core Web Vitals remediation, code minification, and structured search engine optimization.',
    fullDescription:
      'We resolve slow render bottlenecks, unoptimized bundle sizes, render-blocking scripts, and indexing errors. Our engineering team brings websites into full Core Web Vitals green standards to boost both user experience and organic rank eligibility.',
    benefits: [
      'Eliminate layout shifts (CLS) and input delays (INP)',
      'Improved search engine indexing and Google rankings',
      'Reduced server infrastructure costs through intelligent caching',
    ],
    features: [
      'Bundle analysis and code-splitting refactoring',
      'Modern image format pipelines (AVIF/WebP) and responsive srcset',
      'Edge CDN caching and HTTP/3 protocol configurations',
      'Semantic schema markup and OpenGraph verification',
    ],
    targetAudience: 'Businesses suffering from slow load times, high bounce rates, or declining organic traffic.',
    deliveryProcess: [
      { step: 1, title: 'Telemetry & Profiling', description: 'Deep Chrome DevTools, Lighthouse, and network waterfall analysis.' },
      { step: 2, title: 'Codebase Remediation', description: 'Refactor blocking assets, optimize DOM depth, and configure headers.' },
      { step: 3, title: 'Verification', description: 'Validate performance across 4G throttled devices and desktop environments.' },
    ],
    faqs: [
      { question: 'Can you optimize existing legacy sites?', answer: 'Yes. We audit legacy WordPress, Laravel, or custom builds and implement high-impact caching, script deferral, and asset optimizations.' },
    ],
    published: true,
    featured: false,
    order: 4,
  },

  // AI & Intelligent Systems
  {
    id: 'srv-ai-chatbots',
    slug: 'ai-chatbot-development',
    title: 'AI Chatbots & Intelligent Support',
    category: 'AI & Intelligent Systems',
    shortDescription:
      'Custom conversational agents grounded in your private knowledge base, documentation, and product workflows.',
    fullDescription:
      'Deploy intelligent support agents that resolve user questions with deterministic precision. We implement Retrieval-Augmented Generation (RAG) and function-calling architectures that prevent hallucination, cite authoritative internal sources, and seamlessly escalate to human operators.',
    benefits: [
      '24/7 automated resolution for up to 80% of routine client questions',
      'Private knowledge grounding with zero data training leakage',
      'Direct integration with internal ticketing and help desk tools',
    ],
    features: [
      'RAG vector database integration with strict document boundaries',
      'Function calling for order lookups, appointment bookings, and status checks',
      'Audit logging, sentiment analysis, and safety moderation filters',
      'Multi-channel deployment: web widget, WhatsApp, and Slack',
    ],
    targetAudience: 'Customer service teams, SaaS providers, healthcare clinics, and e-commerce stores.',
    deliveryProcess: [
      { step: 1, title: 'Knowledge Pipeline Ingestion', description: 'Index FAQs, documentation, manuals, and internal knowledge bases.' },
      { step: 2, title: 'System Prompt & Guardrails', description: 'Establish tone, safety boundaries, fallback routes, and tool schemas.' },
      { step: 3, title: 'Benchmarking & Deployment', description: 'Run test validation suites against dirty queries before live rollout.' },
    ],
    faqs: [
      { question: 'Will the AI invent false information?', answer: 'We enforce strict retrieval grounding, system boundaries, and low temperature settings so the bot only answers using your verified documents.' },
    ],
    published: true,
    featured: true,
    order: 5,
  },
  {
    id: 'srv-ai-apps',
    slug: 'ai-powered-web-apps',
    title: 'AI-Powered Web Applications',
    category: 'AI & Intelligent Systems',
    shortDescription:
      'Full-stack applications with integrated generative intelligence, automated document parsing, and dynamic predictive capabilities.',
    fullDescription:
      'Transform static workflows into intelligent software. We build production-ready applications that leverage modern foundational models to automate synthesis, document classification, code inspection, computer vision analysis, and contextual recommendations.',
    benefits: [
      'Automate repetitive human processing workflows',
      'Offer differentiating intelligent capabilities to end users',
      'Architected for cost-efficient token usage and high throughput',
    ],
    features: [
      'Streaming responses for immediate interactive feedback',
      'Asynchronous queue management for heavy processing jobs',
      'Strict input validation and output schema guarantees (JSON modes)',
      'Enterprise role-based access control and token quotas',
    ],
    targetAudience: 'Enterprises modernizing internal tooling and founders creating next-generation software products.',
    deliveryProcess: [
      { step: 1, title: 'Feasibility & Model Strategy', description: 'Benchmark model accuracy, latency, and operational cost.' },
      { step: 2, title: 'Application Engineering', description: 'Build backend pipelines, database storage, and responsive UI.' },
      { step: 3, title: 'Load & Token Optimization', description: 'Implement caching layers and edge streaming.' },
    ],
    faqs: [
      { question: 'Which AI models do you support?', answer: 'We build with Gemini, Claude, OpenAI, and open-source models (via vLLM or Ollama), selecting the best fit for speed, cost, and accuracy.' },
    ],
    published: true,
    featured: true,
    order: 6,
  },
  {
    id: 'srv-workflow-automation',
    slug: 'business-workflow-automation',
    title: 'Business Workflow Automation',
    category: 'AI & Intelligent Systems',
    shortDescription:
      'Autonomous integration pipelines that connect your CRM, accounting, communication, and operational databases.',
    fullDescription:
      'Eliminate manual data re-entry between disconnected software suites. We engineer resilient automation pipelines with webhook listeners, retry mechanisms, idempotency keys, and error alert channels.',
    benefits: [
      'Zero manual copy-pasting between disparate software platforms',
      'Immediate real-time data sync across sales, finance, and support',
      'Elimination of human data entry errors',
    ],
    features: [
      'Custom webhook routers and event bus architectures',
      'Data transformation, schema validation, and error quarantine',
      'Audit logs for every executed transaction and payload',
    ],
    targetAudience: 'Operations executives, finance departments, and busy service companies.',
    deliveryProcess: [
      { step: 1, title: 'Process Audit', description: 'Document current manual data workflows and bottleneck points.' },
      { step: 2, title: 'Integration Architecture', description: 'Build connector scripts, error handlers, and transactional logs.' },
      { step: 3, title: 'Staging & Production Handover', description: 'Execute parallel runs to verify data integrity before full cutover.' },
    ],
    faqs: [
      { question: 'What happens if a third-party API goes down?', answer: 'Our workflows use persistent dead-letter queues and automated retries so no transactions are lost during external outages.' },
    ],
    published: true,
    featured: false,
    order: 7,
  },

  // Mobile & Web Applications
  {
    id: 'srv-android-dev',
    slug: 'android-application-development',
    title: 'Mobile Applications (Android & Cross-Platform)',
    category: 'Mobile & Web Applications',
    shortDescription:
      'Native and modern cross-platform mobile apps engineered for speed, offline reliability, and intuitive touch interaction.',
    fullDescription:
      'From Kotlin/Jetpack Compose native Android applications to cross-platform React Native and Flutter builds, we build responsive mobile applications designed for real-world user devices. Features include offline synchronization, push notifications, and biometric authentication.',
    benefits: [
      'Native mobile ergonomics and fluid 60fps gesture handling',
      'Offline-first data architecture with background synchronization',
      'Turnkey Google Play store submission and release management',
    ],
    features: [
      'Biometric authentication (Fingerprint, Face Unlock)',
      'Background workers and push notification pipelines',
      'Optimized memory footprint and battery-conscious processing',
      'Hardware integration (Camera, GPS, Bluetooth, NFC)',
    ],
    targetAudience: 'Startups, logistics operators, consumer apps, and field service companies.',
    deliveryProcess: [
      { step: 1, title: 'Mobile UX & Flow Architecture', description: 'Design mobile-native screens respecting Android guidelines.' },
      { step: 2, title: 'Core Development', description: 'Implement local database (Room/SQLite), API services, and UI.' },
      { step: 3, title: 'Device Testing & Store Deployment', description: 'Test on various physical screen resolutions and submit to store.' },
    ],
    faqs: [
      { question: 'Do you assist with Google Play store compliance?', answer: 'Yes. We prepare the privacy policies, data safety disclosures, asset banners, and technical builds required for store approval.' },
    ],
    published: true,
    featured: true,
    order: 8,
  },
  {
    id: 'srv-pwa',
    slug: 'progressive-web-apps',
    title: 'Progressive Web Apps (PWAs)',
    category: 'Mobile & Web Applications',
    shortDescription:
      'Installable, lightweight web applications that run seamlessly across mobile, tablet, and desktop without app store friction.',
    fullDescription:
      'Deliver native app-like capabilities through the web browser. PWAs install directly to home screens, operate offline via Service Worker caching, and consume a fraction of native app storage size.',
    benefits: [
      'Instant installation without requiring app store downloads or commission fees',
      'Single codebase that serves mobile, tablet, and desktop devices',
      'Instant continuous updates without waiting for app store reviews',
    ],
    features: [
      'Service Worker lifecycle management and asset caching',
      'Web App Manifest with custom app icons and standalone display',
      'Local storage caching with background sync',
    ],
    targetAudience: 'SaaS platforms, portals, internal enterprise tools, and content apps.',
    deliveryProcess: [
      { step: 1, title: 'Architecture & Manifest', description: 'Configure manifest tokens, icons, and install prompts.' },
      { step: 2, title: 'Cache Strategy', description: 'Implement Stale-While-Revalidate and Network-First caching.' },
      { step: 3, title: 'Audit', description: 'Verify PWA compliance via Lighthouse audits.' },
    ],
    faqs: [
      { question: 'Can PWAs work on iOS Safari?', answer: 'Yes, modern iOS Safari supports PWA installation via "Add to Home Screen" and offline caching.' },
    ],
    published: true,
    featured: false,
    order: 9,
  },
  {
    id: 'srv-dashboards',
    slug: 'admin-dashboards',
    title: 'Custom Dashboards & Portals',
    category: 'Mobile & Web Applications',
    shortDescription:
      'Role-based administration consoles, business metrics monitors, and secure customer self-service portals.',
    fullDescription:
      'Empower your team and clients with clean, tabular interfaces. We build fast, responsive portals with granular permission control, CSV data exports, search filters, and real-time activity feeds.',
    benefits: [
      'Consolidate business metrics into a single real-time view',
      'Role-based access control protecting confidential data',
      'Intuitive data management eliminating operational backlog',
    ],
    features: [
      'Tabular figures and sortable, searchable data tables',
      'Role-based authorization (Super Admin, Manager, Read-Only)',
      'Exportable reporting and custom filter states',
      'Secure session management and audit trails',
    ],
    targetAudience: 'Operations leads, product managers, and B2B SaaS companies.',
    deliveryProcess: [
      { step: 1, title: 'Role & Data Modeling', description: 'Define user roles, permissions, and entity relationships.' },
      { step: 2, title: 'Dashboard UI Engineering', description: 'Build dense, legible tables and intuitive forms.' },
      { step: 3, title: 'Security Hardening', description: 'Verify row-level access controls and API token validation.' },
    ],
    faqs: [
      { question: 'Can we restrict views based on employee department?', answer: 'Yes. We implement Attribute-Based and Role-Based Access Control so users only see authorized records.' },
    ],
    published: true,
    featured: true,
    order: 10,
  },

  // Software & SaaS
  {
    id: 'srv-custom-software',
    slug: 'custom-business-software',
    title: 'Custom Business Software & ERP',
    category: 'Software & SaaS',
    shortDescription:
      'Tailor-made software systems designed around your precise business operational requirements and workflows.',
    fullDescription:
      'When off-the-shelf software is bloated, inflexible, or expensive, we engineer custom systems built exclusively around how your organization operates. We handle inventory, billing, job scheduling, customer records, and integrations.',
    benefits: [
      '100% intellectual property ownership without monthly per-seat licensing fees',
      'Engineered exactly to your specific operational terminology and flows',
      'Scalable architecture ready for growing team sizes and transaction volumes',
    ],
    features: [
      'Relational or document database architecture with strict data integrity',
      'Automated PDF invoice generation and billing workflows',
      'Role-based access control and comprehensive audit logging',
      'REST / GraphQL API endpoints for partner integrations',
    ],
    targetAudience: 'Established businesses outgrowing generic software tools or spreadsheets.',
    deliveryProcess: [
      { step: 1, title: 'Operational Deep-Dive', description: 'Map workflows, data entities, edge cases, and compliance.' },
      { step: 2, title: 'Iterative Engineering', description: 'Deliver working functional milestones with continuous feedback.' },
      { step: 3, title: 'Data Migration & Training', description: 'Migrate legacy data and train key operational stakeholders.' },
    ],
    faqs: [
      { question: 'Who owns the intellectual property and code?', answer: 'You own 100% of the custom code, database schemas, and assets upon project completion.' },
    ],
    published: true,
    featured: true,
    order: 11,
  },
  {
    id: 'srv-api-integrations',
    slug: 'api-development-integrations',
    title: 'API Development & Integrations',
    category: 'Software & SaaS',
    shortDescription:
      'Secure, documented RESTful and microservice APIs connecting proprietary software with external partner systems.',
    fullDescription:
      'We design, build, and deploy reliable APIs with clean documentation, rate limiting, token authentication, and robust error formats. Whether exposing services to partners or connecting internal microservices, we ensure seamless communication.',
    benefits: [
      'Standardized interface for web, mobile, and third-party consumers',
      'High throughput with low latency and structured caching',
      'Swagger / OpenAPI interactive documentation included',
    ],
    features: [
      'JWT / API key authentication and IP allowlisting',
      'Strict input schema validation and error responses',
      'Rate limiting and DDoS mitigation headers',
    ],
    targetAudience: 'Engineering teams, platform businesses, and SaaS founders.',
    deliveryProcess: [
      { step: 1, title: 'API Contract Design', description: 'Define endpoints, payload schemas, and response codes.' },
      { step: 2, title: 'Implementation', description: 'Code endpoints with database ORM and validation middlewares.' },
      { step: 3, title: 'Integration Testing', description: 'Run automated end-to-end integration and load tests.' },
    ],
    faqs: [
      { question: 'Do you provide documentation for our external developers?', answer: 'Yes. We deliver interactive OpenAPI/Swagger specifications and code samples.' },
    ],
    published: true,
    featured: false,
    order: 12,
  },

  // Digital Business Services
  {
    id: 'srv-ui-ux',
    slug: 'ui-ux-design',
    title: 'UI/UX & Product Design',
    category: 'Digital Business Services',
    shortDescription:
      'Human-centered digital interfaces crafted with visual restraint, clear typographic scale, and seamless usability.',
    fullDescription:
      'We design modern digital experiences that prioritize function, clarity, and brand distinction. Every design includes accessible color palettes, intuitive user journeys, and component design tokens ready for development.',
    benefits: [
      'Eliminate user confusion and reduce support inquiries',
      'Distinctive visual branding that elevates market authority',
      'Smooth transition to frontend engineering with consistent tokens',
    ],
    features: [
      'Wireframing and interactive prototypes',
      'Design systems with reusable components and variants',
      'WCAG AA accessible contrast verification',
    ],
    targetAudience: 'Software founders, marketing heads, and product teams planning new releases.',
    deliveryProcess: [
      { step: 1, title: 'User Research', description: 'Study user intent, workflows, and competitor visual gaps.' },
      { step: 2, title: 'Interactive Wireframes', description: 'Validate layout structure and information density.' },
      { step: 3, title: 'Design System Delivery', description: 'Provide complete component specs, typography, and assets.' },
    ],
    faqs: [
      { question: 'What tools do you use for design deliverables?', answer: 'We primarily design in Figma with complete auto-layout component systems and design tokens.' },
    ],
    published: true,
    featured: false,
    order: 13,
  },
  {
    id: 'srv-tech-consultation',
    slug: 'technical-consultation',
    title: 'Technical Consultation & Architecture',
    category: 'Digital Business Services',
    shortDescription:
      'Pragmatic architectural guidance, tech stack selection, codebase audits, and roadmap strategy for founders.',
    fullDescription:
      'Avoid costly technical debt before writing a single line of code. We advise founders and engineering leads on technology stack choices, cloud deployment strategies, security best practices, and hiring roadmaps.',
    benefits: [
      'Prevent expensive architectural rewrites down the line',
      'Objective technology stack evaluations free of vendor bias',
      'Clear, actionable implementation roadmaps',
    ],
    features: [
      'Codebase architecture and security audits',
      'Cloud infrastructure cost optimization review',
      'Technical specification documentation',
    ],
    targetAudience: 'Founders, CTOs, and non-technical business leaders evaluating digital investments.',
    deliveryProcess: [
      { step: 1, title: 'System Discovery', description: 'Review current systems, constraints, and business objectives.' },
      { step: 2, title: 'Architectural Analysis', description: 'Evaluate options against scalability, cost, and team velocity.' },
      { step: 3, title: 'Roadmap Document', description: 'Deliver comprehensive technical blueprint with milestone recommendations.' },
    ],
    faqs: [
      { question: 'Can you audit an existing application built by another agency?', answer: 'Yes. We conduct thorough architectural, security, and performance audits with line-item remediation notes.' },
    ],
    published: true,
    featured: false,
    order: 14,
  },

  // Technology Support
  {
    id: 'srv-troubleshooting',
    slug: 'website-troubleshooting',
    title: 'Website & Application Troubleshooting',
    category: 'Technology Support',
    shortDescription:
      'Rapid diagnostics, bug fixes, database repair, broken script resolution, and server deployment assistance.',
    fullDescription:
      'When a website breaks, throws 500 errors, or crashes during peak traffic, our experienced engineers step in to isolate the root cause and restore operational health safely without data corruption.',
    benefits: [
      'Rapid root-cause isolation and emergency remediation',
      'Safe rollback and database backup prior to intervention',
      'Post-incident postmortem and preventative hardening',
    ],
    features: [
      'Runtime error and server log investigation',
      'Database migration recovery and SSL certificate fixes',
      'API integration error resolution',
    ],
    targetAudience: 'Businesses facing critical website outages, broken functionality, or deployment failures.',
    deliveryProcess: [
      { step: 1, title: 'Triage & Stabilization', description: 'Assess incident severity and secure working data snapshots.' },
      { step: 2, title: 'Root Cause Resolution', description: 'Debug script, database, or server configuration issue.' },
      { step: 3, title: 'Verification & Hardening', description: 'Verify normal operations and implement preventative monitoring.' },
    ],
    faqs: [
      { question: 'Can you assist with urgent production issues?', answer: 'Yes. Submit an enquiry through our contact portal with incident details for expedited response.' },
    ],
    published: true,
    featured: false,
    order: 15,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-snatch',
    slug: 'snatch',
    name: 'Snatch by NexFix',
    tagline: 'Streamlined Media Utility & Content Manager',
    category: 'Desktop & Mobile Utility',
    description:
      'Snatch by NexFix is a high-speed media downloading and content management utility engineered for verified sources and personal archive workflows. Built with a minimalist native interface, it manages multi-threaded transfers, format conversions, and offline library organization.',
    status: 'Beta',
    version: 'v0.9.4-beta',
    platforms: ['Windows', 'macOS', 'Android'],
    features: [
      'Multi-threaded buffer streaming for maximum download speed',
      'Built-in audio extraction and format transcode options',
      'Local library cataloging with metadata tagging',
      'Zero background telemetry or ad tracking',
    ],
    verifiedDownloadUrl: 'https://github.com/nexfix-tech/snatch-releases',
    launchDate: 'Q3 2026',
    published: true,
    featured: true,
    order: 1,
    releaseNotes: [
      'Added high-efficiency video transcoding support.',
      'Refined multi-thread segmenting algorithm for unstable connections.',
      'Optimized memory usage during batch downloads.',
    ],
    iconType: 'downloader',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-nexgpt',
    slug: 'nexgpt',
    name: 'NexGPT',
    tagline: 'Contextual AI Assistant & Intelligent Developer Tools',
    category: 'Artificial Intelligence',
    description:
      'NexGPT is an enterprise-ready intelligent assistant and prompt workspace designed for technical workflows, code analysis, structured document synthesis, and automated business correspondence. Built with privacy-first context boundaries.',
    status: 'Beta',
    version: 'v1.2.0-preview',
    platforms: ['Web', 'Desktop Client', 'REST API'],
    features: [
      'Context-aware code review and refactoring assistant',
      'Custom workspace prompt templates and shared team presets',
      'Strict zero-retention privacy mode for confidential client documents',
      'Direct integration with internal developer toolchains',
    ],
    verifiedDownloadUrl: 'https://nexgpt.nexfix.com',
    launchDate: 'Q2 2026',
    published: true,
    featured: true,
    order: 2,
    releaseNotes: [
      'Upgraded reasoning model routing with dynamic latency matching.',
      'Introduced exportable structured JSON schemas.',
      'Integrated markdown code block copy and live syntax highlighter.',
    ],
    iconType: 'assistant',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-nexdrive',
    slug: 'nexdrive',
    name: 'NexDrive',
    tagline: 'Encrypted Distributed Backup & File Storage',
    category: 'Cloud Infrastructure',
    description:
      'NexDrive is an upcoming secure file backup and storage platform engineered with client-side zero-knowledge encryption, automated folder synchronizers, and decentralized redundancy.',
    status: 'In Development',
    version: 'v0.1.0-alpha (Internal)',
    platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    features: [
      'Client-side zero-knowledge cryptographic vault encryption',
      'Differential block-level file sync saving bandwidth on large files',
      'Time-machine file versioning with granular point-in-time recovery',
      'Self-hosted and private enterprise cloud deployment options',
    ],
    verifiedDownloadUrl: undefined, // Subject to implementation status - no verified public download yet
    launchDate: 'Late 2026',
    published: true,
    featured: true,
    order: 3,
    releaseNotes: [
      'Alpha cryptographic protocol specification finalized.',
      'Core differential sync engine undergoing benchmark testing.',
    ],
    iconType: 'cloud',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-nexdevkit',
    slug: 'nexfix-devkit',
    name: 'NexFix DevKit',
    tagline: 'Developer Utilities & Scaffold Tooling Suite',
    category: 'Developer Tools',
    description:
      'A collection of command-line utilities, API testing helpers, and component scaffolds built by NexFix engineers to accelerate development cycles and enforce security standards.',
    status: 'In Development',
    version: 'v0.3.0',
    platforms: ['CLI (npm / Homebrew)', 'VS Code Extension'],
    features: [
      'Automated Firestore security rule vulnerability linter',
      'Schema generator for JSON-LD and OpenAPI specifications',
      'Rapid API payload mock generator with realistic edge cases',
    ],
    verifiedDownloadUrl: undefined,
    launchDate: 'Q4 2026',
    published: true,
    featured: false,
    order: 4,
    iconType: 'tool',
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-logistics-portal',
    slug: 'enterprise-logistics-portal',
    title: 'Enterprise Logistics & Fleet Dispatcher',
    clientType: 'Commercial Freight & Logistics Provider',
    summary:
      'Real-time vehicle telemetry, dynamic route assignment, and dispatcher coordination platform.',
    description:
      'Replaced a fragmented legacy dispatching system with a real-time web portal. Dispatched trucks, monitored GPS feeds, and automated electronic bills of lading across 4 regional transport hubs.',
    technologies: ['React', 'TypeScript', 'Node.js', 'WebSocket', 'Tailwind CSS', 'PostgreSQL'],
    outcomes: [
      'Reduced dispatcher coordination turnaround by 42%',
      'Eliminated manual paper manifest tracking for 1,200+ monthly shipments',
      'Maintained 99.98% operational uptime across high-traffic hours',
    ],
    liveUrl: 'https://nexfix.com/portfolio/enterprise-logistics-portal',
    category: 'Web Applications',
    published: true,
    featured: true,
    order: 1,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-telehealth-pwa',
    slug: 'telehealth-appointment-engine',
    title: 'Telehealth Consult & Patient Scheduling PWA',
    clientType: 'Private Medical Clinic Network',
    summary:
      'HIPAA-compliant patient appointment booking, tele-consultation video rooms, and secure digital prescription delivery.',
    description:
      'Engineered an installable Progressive Web App allowing patients to book visits in seconds, receive automated reminders, and connect to encrypted video consultations directly from mobile browsers without installing native software.',
    technologies: ['React 19', 'WebRTC', 'Firebase Firestore', 'Tailwind CSS', 'Service Workers'],
    outcomes: [
      'Over 8,500 patient appointments processed with zero client install friction',
      'Decreased no-show rate from 18% to under 5% using automated notifications',
      '100% compliant data isolation and encrypted medical record vaults',
    ],
    liveUrl: 'https://nexfix.com/portfolio/telehealth-appointment-engine',
    category: 'Mobile & Web Applications',
    published: true,
    featured: true,
    order: 2,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-omnicommerce-store',
    slug: 'omnicommerce-cloud-storefront',
    title: 'High-Performance Headless E-commerce Store',
    clientType: 'Lifestyle & Specialty Hardware Retailer',
    summary:
      'Lightning-fast headless catalog search, multi-currency checkout, and warehouse inventory sync.',
    description:
      'Architected a custom headless storefront replacing a sluggish monolithic store. Optimized product search to under 80ms across 40,000 SKUs and integrated automated stock decrement with local fulfillment centers.',
    technologies: ['Next.js', 'Tailwind CSS', 'Stripe API', 'Redis', 'Algolia Search'],
    outcomes: [
      'Mobile checkout completion improved by 34%',
      'Average page load dropped from 4.1s to 0.7s',
      'Zero cart drop-off during peak seasonal product drops',
    ],
    liveUrl: 'https://nexfix.com/portfolio/omnicommerce-cloud-storefront',
    category: 'Website Development',
    published: true,
    featured: true,
    order: 3,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'proj-doc-ai-engine',
    slug: 'automated-document-ai-pipeline',
    title: 'Automated Invoice & Document Extraction AI',
    clientType: 'Accounting & Corporate Advisory Firm',
    summary:
      'Intelligent optical character recognition and multi-language tabular data parser saving 200+ hours monthly.',
    description:
      'Engineered a secure background processing microservice that ingests mixed-format PDFs, scans, and invoices, extracting structured line items and routing data straight into ERP accounting ledgers.',
    technologies: ['Python', 'FastAPI', 'Gemini API', 'Docker', 'PostgreSQL'],
    outcomes: [
      'Automated extraction accuracy verified at 99.4% on complex multi-page invoices',
      'Eliminated 220 hours of manual bookkeeping data entry each month',
      'Strict client data isolation with zero training retention',
    ],
    liveUrl: 'https://nexfix.com/portfolio/automated-document-ai-pipeline',
    category: 'AI & Intelligent Systems',
    published: true,
    featured: true,
    order: 4,
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_FAQS: Faq[] = [
  {
    id: 'faq-1',
    question: 'What is NexFix, and what types of technology do you build?',
    answer:
      'NexFix is a digital solutions and technology brand. We design and engineer modern websites, intelligent AI systems, Android and cross-platform mobile apps, custom software platforms, workflow automations, and proprietary software products.',
    category: 'General',
    order: 1,
    published: true,
  },
  {
    id: 'faq-2',
    question: 'How does the project engagement process work?',
    answer:
      'Our projects follow a disciplined 6-stage engineering process: 1. Discovery (scope & requirements), 2. Design (UI/UX & architecture), 3. Development (clean code & sprint demos), 4. Testing (performance & security audits), 5. Launch (deployment & domain rollout), and 6. Support (ongoing maintenance & evolution).',
    category: 'Process',
    order: 2,
    published: true,
  },
  {
    id: 'faq-3',
    question: 'Do we own the source code and intellectual property upon delivery?',
    answer:
      'Yes, absolutely. For all custom client projects, 100% of the proprietary source code, database architectures, designs, and digital assets become your full property upon project completion and final settlement.',
    category: 'Ownership & Legal',
    order: 3,
    published: true,
  },
  {
    id: 'faq-4',
    question: 'How do you handle AI integration without exposing sensitive company data?',
    answer:
      'We enforce enterprise data privacy boundaries: we use zero-data-retention API endpoints, private vector databases, and client-isolated storage. Your proprietary operational data is never fed back into public model training.',
    category: 'AI & Security',
    order: 4,
    published: true,
  },
  {
    id: 'faq-5',
    question: 'What happens after launch? Do you provide maintenance and updates?',
    answer:
      'Yes. We offer ongoing maintenance retainers covering security patching, server monitoring, framework dependency upgrades, performance health checks, and iterative feature development.',
    category: 'Support & Maintenance',
    order: 5,
    published: true,
  },
  {
    id: 'faq-6',
    question: 'How do I request a quote or start a project with NexFix?',
    answer:
      'You can submit a project enquiry directly through our website via the "Start a Project" button or contact page. Our engineering team will review your specifications and get in touch within 24 business hours with an initial assessment.',
    category: 'Enquiries',
    order: 6,
    published: true,
  },
];
