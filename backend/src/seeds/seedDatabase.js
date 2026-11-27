import bcrypt from 'bcryptjs';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { BlogPost } from '../models/BlogPost.js';
import { PricingPlan } from '../models/PricingPlan.js';
import { Project } from '../models/Project.js';
import { SeoEntry } from '../models/SeoEntry.js';
import { Service } from '../models/Service.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { SoftwareProduct } from '../models/SoftwareProduct.js';
import { ROLE_PERMISSIONS, User } from '../models/User.js';
export async function seedDatabaseIfNeeded() {
    // 1. Seed initial Super Admin if none exists
    const adminCount = await User.countDocuments();
    if (adminCount === 0) {
        const passwordHash = await bcrypt.hash(unifiedConfig.adminSeed.password, 12);
        await User.create({
            name: unifiedConfig.adminSeed.name,
            email: unifiedConfig.adminSeed.email.toLowerCase(),
            passwordHash,
            role: 'super_admin',
            permissions: ROLE_PERMISSIONS.super_admin,
            isActive: true,
        });
    }
    // 2. Seed SiteSettings singleton
    const existingSettings = await SiteSettings.findOne({ key: 'default' });
    if (!existingSettings) {
        await SiteSettings.create({ key: 'default' });
    }
    // 3. Seed 9 Software Product Categories (honestly marked in_development / beta — never falsely advertised as launched!)
    const productCount = await SoftwareProduct.countDocuments();
    if (productCount === 0) {
        await SoftwareProduct.insertMany([
            {
                name: 'WEVAXIO Pulse CRM',
                slug: 'wevaxio-pulse-crm',
                category: 'CRM Software',
                tagline: 'Intelligent pipeline, lead automation, and customer lifecycle control.',
                shortDescription: 'Unified CRM platform for B2B sales teams, deal tracking, follow-up reminders, and omnichannel customer profiles.',
                fullDescription: 'Built on MERN architecture for multi-team responsiveness, WEVAXIO Pulse CRM consolidates leads, quotes, customer timelines, and sales analytics in one workspace. Deployment options include multi-tenant Cloud SaaS and dedicated private instances.',
                features: [
                    'Visual deal stages & lead scoring',
                    'Automated follow-up tasks & email logs',
                    'Role-based sales team permissions',
                    'Customer timeline & revenue reporting',
                ],
                modules: ['Leads Desk', 'Deal Pipeline', 'Account Directory', 'Sales Analytics'],
                industries: ['SaaS & Startups', 'B2B Services', 'Real Estate', 'Agencies'],
                deploymentOptions: ['Cloud SaaS', 'Private Cloud', 'Custom Enterprise'],
                releaseStage: 'beta',
                releaseNotice: 'Currently in private Beta — not yet publicly launched. Request a live architecture preview or early-access onboarding.',
                startingPriceLabel: 'Early Access / Custom Quote',
                status: 'published',
                featured: true,
                order: 1,
            },
            {
                name: 'WEVAXIO Core ERP',
                slug: 'wevaxio-core-erp',
                category: 'ERP Software',
                tagline: 'Modular enterprise resource planning for finance, procurement, and operations.',
                shortDescription: 'Integrated multi-department ERP suite uniting procurement, warehouse workflows, approvals, and executive telemetry.',
                fullDescription: 'WEVAXIO Core ERP replaces fragmented spreadsheets and disconnected tools with one cohesive MERN operations backbone tailored to growing businesses and multi-branch enterprises.',
                features: [
                    'Multi-branch ledger & cost centers',
                    'Purchase orders & vendor approvals',
                    'Role-scoped workflow governance',
                    'Audit trails & scheduled exports',
                ],
                modules: ['Procurement', 'Operations Ledger', 'Approvals Engine', 'Executive Reports'],
                industries: ['Manufacturing', 'Distribution', 'Logistics', 'Enterprise'],
                deploymentOptions: ['On-Premise License', 'Private Cloud', 'Custom Enterprise'],
                releaseStage: 'in_development',
                releaseNotice: 'In active engineering — available for custom enterprise implementation and early design-partner demos.',
                startingPriceLabel: 'Enterprise License / Custom Build',
                status: 'published',
                featured: true,
                order: 2,
            },
            {
                name: 'WEVAXIO Campus Suite',
                slug: 'wevaxio-campus-suite',
                category: 'School Management Software',
                tagline: 'Complete digital campus platform for schools, academies, and institutes.',
                shortDescription: 'Student admissions, attendance tracking, fee billing, academic schedules, and parent communication portals.',
                fullDescription: 'Designed for educational institutions seeking modern administration without complexity, WEVAXIO Campus Suite coordinates admissions, classrooms, digital receipts, and staff administration from one cloud console.',
                features: [
                    'Admissions & student record profiles',
                    'Fee invoicing & payment tracking',
                    'Attendance, timetables & exam reports',
                    'Parent & faculty notice portal',
                ],
                modules: ['Admissions', 'Fee Billing', 'Academics', 'Admin Portal'],
                industries: ['Education & Institutions'],
                deploymentOptions: ['Cloud SaaS', 'On-Premise License'],
                releaseStage: 'in_development',
                releaseNotice: 'Currently in active development — schedule a preview walkthrough for your institution.',
                startingPriceLabel: 'Institutional Preview / Quote',
                status: 'published',
                featured: true,
                order: 3,
            },
            {
                name: 'WEVAXIO Commerce OS',
                slug: 'wevaxio-commerce-os',
                category: 'E-Commerce Software',
                tagline: 'High-speed headless storefront and multi-channel order engine.',
                shortDescription: 'Modern e-commerce software combining custom React storefronts, catalog control, promo engines, and order management.',
                fullDescription: 'Built for retail brands and D2C businesses outgrowing rigid templates, WEVAXIO Commerce OS delivers sub-second storefront experiences paired with full backend inventory and order fulfillment controls.',
                features: [
                    'High-speed React storefront & search',
                    'SKU variants, coupons & tax rules',
                    'Order tracking & invoice generation',
                    'Customer accounts & retention metrics',
                ],
                modules: ['Storefront Engine', 'Catalog CMS', 'Order Fulfillment', 'Checkout API'],
                industries: ['Retail & D2C', 'Consumer Brands', 'Wholesale'],
                deploymentOptions: ['Cloud SaaS', 'Custom Hybrid'],
                releaseStage: 'beta',
                releaseNotice: 'In Beta engineering — request a live technical demo or custom storefront rollout.',
                startingPriceLabel: 'Early Access / Custom Storefront',
                status: 'published',
                featured: true,
                order: 4,
            },
            {
                name: 'WEVAXIO StockFlow',
                slug: 'wevaxio-stockflow',
                category: 'Inventory Management Software',
                tagline: 'Real-time multi-warehouse stock visibility, SKU tracking, and reorder alerts.',
                shortDescription: 'Track stock movements, supplier purchase orders, batch/serial inventory, and low-stock thresholds across locations.',
                fullDescription: 'WEVAXIO StockFlow eliminates stockouts and manual reconciliation errors with clean barcode-ready SKU workflows, multi-warehouse transfers, and automated threshold alerts.',
                features: [
                    'Multi-warehouse stock transfers',
                    'Low-stock & reorder threshold alerts',
                    'Supplier & purchase order management',
                    'Stock valuation & movement history',
                ],
                modules: ['Warehouse Ledger', 'SKU Catalog', 'Supplier POs', 'Stock Alerts'],
                industries: ['Retail & Wholesale', 'Manufacturing', 'Logistics'],
                deploymentOptions: ['Cloud SaaS', 'On-Premise License'],
                releaseStage: 'in_development',
                releaseNotice: 'In active engineering — not yet publicly released. Book a preview to shape early rollout.',
                startingPriceLabel: 'Early Access Waitlist',
                status: 'published',
                featured: false,
                order: 5,
            },
            {
                name: 'WEVAXIO LedgerPro',
                slug: 'wevaxio-ledgerpro',
                category: 'Billing & Accounting Software',
                tagline: 'Automated invoicing, GST/tax-ready billing, and recurring subscription ledger.',
                shortDescription: 'Streamline quotes, invoices, tax breakdowns, expense tracking, and recurring customer billing.',
                fullDescription: 'Engineered for startups, agencies, and SMB finance teams, WEVAXIO LedgerPro brings clean invoicing, customer payment tracking, and financial summaries together with zero spreadsheet clutter.',
                features: [
                    'Branded PDF quotes & tax invoices',
                    'Recurring subscription billing cycles',
                    'Expense logging & profit snapshots',
                    'Exportable financial audit trails',
                ],
                modules: ['Invoicing', 'Recurring Billing', 'Expenses', 'Tax Reports'],
                industries: ['Financial & Advisory', 'Retail', 'SaaS & Agencies'],
                deploymentOptions: ['Cloud SaaS', 'On-Premise License'],
                releaseStage: 'in_development',
                releaseNotice: 'Currently in active development — join the early access waitlist or request a walkthrough.',
                startingPriceLabel: 'Early Access Waitlist',
                status: 'published',
                featured: false,
                order: 6,
            },
            {
                name: 'WEVAXIO PeopleHub',
                slug: 'wevaxio-peoplehub',
                category: 'HR Management Software',
                tagline: 'Internal workforce operations, attendance, leave, and payroll readiness.',
                shortDescription: 'Centralized employee directory, attendance & leave approvals, policy docs, and payroll calculation prep.',
                fullDescription: 'WEVAXIO PeopleHub helps businesses manage internal teams effortlessly with structured employee records, role hierarchies, leave workflows, and compliance-ready operational logs.',
                features: [
                    'Employee profiles & department hierarchy',
                    'Leave & attendance approval workflows',
                    'Payslip breakdown & cycle export',
                    'Internal policy acknowledgement tracking',
                ],
                modules: ['Staff Directory', 'Leave & Time', 'Payroll Prep', 'Team Access'],
                industries: ['Corporate Teams', 'Startups', 'Healthcare', 'Education'],
                deploymentOptions: ['Cloud SaaS', 'Private Cloud'],
                releaseStage: 'in_development',
                releaseNotice: 'In active engineering — not yet launched publicly. Request a guided concept walkthrough.',
                startingPriceLabel: 'Early Access Waitlist',
                status: 'published',
                featured: false,
                order: 7,
            },
            {
                name: 'WEVAXIO NeuralSuite AI',
                slug: 'wevaxio-neuralsuite-ai',
                category: 'AI-Powered Software',
                tagline: 'Enterprise AI copilots, document intelligence, and workflow automation.',
                shortDescription: 'Grounded retrieval-augmented knowledge assistants, automated document parsing, and intelligent operational copilots.',
                fullDescription: 'WEVAXIO NeuralSuite AI integrates safe, cited intelligence into real business operations—enabling teams to query internal documents, automate triage, and monitor evaluation quality.',
                features: [
                    'Cited RAG knowledge assistants',
                    'Automated document extraction & tagging',
                    'Role-scoped data access guardrails',
                    'Prompt evaluation & latency telemetry',
                ],
                modules: ['Knowledge Index', 'Copilot API', 'Guardrails Engine', 'Eval Console'],
                industries: ['Enterprise', 'Financial & Legal', 'Healthcare', 'SaaS'],
                deploymentOptions: ['Private Cloud', 'Cloud SaaS', 'Custom Enterprise'],
                releaseStage: 'beta',
                releaseNotice: 'Available as Beta pilot & custom enterprise deployment — book a technical architecture demo.',
                startingPriceLabel: 'Pilot & Custom Enterprise',
                status: 'published',
                featured: true,
                order: 8,
            },
            {
                name: 'WEVAXIO Custom Forge',
                slug: 'wevaxio-custom-forge',
                category: 'Custom Business Software',
                tagline: 'Bespoke software platforms engineered exclusively around your business rules.',
                shortDescription: 'End-to-end custom MERN applications, internal portals, SaaS MVPs, and legacy system modernization built to specification.',
                fullDescription: 'When off-the-shelf products cannot match your unique competitive workflows, WEVAXIO engineers dedicated custom business software—complete with IP ownership, licensing clarity, and ongoing support.',
                features: [
                    'Bespoke domain & database architecture',
                    'Custom admin dashboards & customer portals',
                    'Third-party ERP, payment & API integrations',
                    'Dedicated SLA support & evolution sprints',
                ],
                modules: ['Custom Core API', 'Web & Mobile UI', 'Admin Control Plane', 'Cloud DevOps'],
                industries: ['All Industries'],
                deploymentOptions: ['Custom Build', 'On-Premise License', 'Private Cloud'],
                releaseStage: 'waitlist',
                releaseNotice: 'Tailored per engagement — request a scoping session to map architecture, licensing, and delivery milestones.',
                startingPriceLabel: 'Custom Project Scope',
                status: 'published',
                featured: true,
                order: 9,
            },
        ]);
    }
    // 4. Seed Pricing & Licensing Plans (strictly labelled pre_order / custom_quote — zero fake live launch claims!)
    const pricingCount = await PricingPlan.countDocuments();
    if (pricingCount === 0) {
        await PricingPlan.insertMany([
            {
                name: 'Startup SaaS Preview',
                slug: 'startup-saas-preview',
                productName: 'WEVAXIO SaaS Suite (Early Access)',
                tierType: 'saas_subscription',
                monthlyPrice: 49,
                annualPrice: 39,
                currency: 'USD',
                billingCycleLabel: 'per workspace / month',
                description: 'Early-access subscription reservation for startups and small teams adopting WEVAXIO CRM, Billing, or StockFlow modules.',
                features: [
                    'Up to 10 team seats',
                    'Cloud SaaS hosting & TLS encryption',
                    'Role-based access permissions',
                    'Priority onboarding when module opens',
                ],
                availabilityStatus: 'pre_order',
                highlighted: false,
                ctaLabel: 'Reserve Early Access',
                status: 'published',
                order: 1,
            },
            {
                name: 'Growth Business Suite',
                slug: 'growth-business-suite',
                productName: 'WEVAXIO Multi-Module Platform',
                tierType: 'saas_subscription',
                monthlyPrice: 149,
                annualPrice: 119,
                currency: 'USD',
                billingCycleLabel: 'per workspace / month',
                description: 'Unified SaaS reservation combining CRM, Inventory, Billing, and AI assistant workflows for scaling organizations.',
                features: [
                    'Up to 50 team seats',
                    'Multi-module workflow automation',
                    'REST API & webhook integrations',
                    'Dedicated implementation guidance',
                ],
                availabilityStatus: 'pre_order',
                highlighted: true,
                ctaLabel: 'Request Early Access Plan',
                status: 'published',
                order: 2,
            },
            {
                name: 'Enterprise Software License',
                slug: 'enterprise-software-license',
                productName: 'Dedicated Cloud or On-Premise License',
                tierType: 'software_license',
                monthlyPrice: 499,
                annualPrice: 399,
                currency: 'USD',
                billingCycleLabel: 'starting license / month',
                description: 'Private VPC or on-premise software licensing with custom data isolation, SSO/RBAC tuning, and SLA support.',
                features: [
                    'Unlimited or custom seat tiers',
                    'Private cloud / on-premise deployment',
                    'Dedicated MongoDB cluster topology',
                    'SLA-backed support & training',
                ],
                availabilityStatus: 'custom_quote',
                highlighted: false,
                ctaLabel: 'Request Licensing Quote',
                status: 'published',
                order: 3,
            },
            {
                name: 'Custom Software & AI Build',
                slug: 'custom-software-ai-build',
                productName: 'WEVAXIO Custom Business Software',
                tierType: 'custom_enterprise',
                monthlyPrice: 0,
                annualPrice: 0,
                currency: 'USD',
                billingCycleLabel: 'milestone-based engagement',
                description: 'Bespoke SaaS product engineering, enterprise software, or AI system built specifically around your organization.',
                features: [
                    'Full architecture & UI/UX design system',
                    'MERN + TypeScript custom engineering',
                    'Full source & IP ownership options',
                    'Post-launch maintenance & evolution',
                ],
                availabilityStatus: 'custom_quote',
                highlighted: false,
                ctaLabel: 'Request Custom Scope',
                status: 'published',
                order: 4,
            },
        ]);
    }
    // 5. Seed 6 Core Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
        await Service.insertMany([
            {
                title: 'AI & Machine Learning',
                slug: 'ai-machine-learning',
                tagline: 'Production intelligence embedded directly inside your software products.',
                shortDescription: 'Custom LLM workflows, retrieval-augmented knowledge engines, predictive models, and autonomous operational agents designed with strict guardrails.',
                fullDescription: 'WEVAXIO builds practical, measurable artificial intelligence systems that integrate seamlessly into SaaS products and enterprise software. From private RAG knowledge assistants and document intelligence to multi-step agent pipelines, we engineer AI capabilities built for reliability and auditability.',
                category: 'Artificial Intelligence',
                iconName: 'BrainCircuit',
                accentColor: '#A855F7',
                layoutVariant: 'neural-grid',
                benefits: [
                    {
                        title: 'Grounded Retrieval & Zero-Hallucination Guardrails',
                        description: 'Every answer is cited against indexed enterprise knowledge with schema-validated tool outputs.',
                    },
                    {
                        title: 'Latency & Cost Optimization',
                        description: 'Hybrid model routing, semantic caching, and streaming UX keep responses fast and predictable.',
                    },
                    {
                        title: 'Security & Data Sovereignty',
                        description: 'Role-aware vector filtering and private deployments ensure sensitive records never leak across tenants.',
                    },
                ],
                deliverables: [
                    'AI Architecture & Evaluation Matrix',
                    'Vector Indexing & Ingestion Pipeline',
                    'Streaming Inference API & Guardrails',
                    'Human-in-the-Loop Feedback Console',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Use-Case & Data Audit',
                        description: 'Map high-leverage workflows, latency budgets, and ground-truth datasets.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Retrieval & Agent Prototyping',
                        description: 'Build benchmarked evaluation suites before writing production UI.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Interface & Guardrail Integration',
                        description: 'Embed transparent AI controls, citations, and fallback flows in React.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Observability & Drift Monitoring',
                        description: 'Deploy telemetry dashboards tracking accuracy, token cost, and adoption.',
                    },
                ],
                techStack: ['Node.js', 'Python', 'TypeScript', 'MongoDB Vector Search', 'REST / SSE'],
                status: 'published',
                featured: true,
                order: 1,
            },
            {
                title: 'Custom Software Development',
                slug: 'custom-software-development',
                tagline: 'Resilient full-stack systems engineered around your exact operational model.',
                shortDescription: 'End-to-end MERN web platforms, internal ERPs, multi-tenant SaaS backends, and secure API ecosystems engineered for scale.',
                fullDescription: 'Off-the-shelf software forces businesses to bend around rigid workflows. We architect bespoke full-stack applications on Node.js, Express, MongoDB, and React + TypeScript—featuring strict role-based access control, modular domain services, automated test suites, and administrative command centers.',
                category: 'Software Engineering',
                iconName: 'Cpu',
                accentColor: '#2563EB',
                layoutVariant: 'modular-matrix',
                benefits: [
                    {
                        title: 'Clean Layered Architecture',
                        description: 'Routes, controllers, services, and data models remain cleanly decoupled and effortless to extend.',
                    },
                    {
                        title: 'Enterprise Auth & RBAC',
                        description: 'JWT sessions, scoped permissions, input sanitization, and audit trails built in from day one.',
                    },
                    {
                        title: 'Unified Data Ownership',
                        description: 'Flexible MongoDB schemas tailored to real operational data without brittle migration bottlenecks.',
                    },
                ],
                deliverables: [
                    'System Architecture & API Specification',
                    'TypeScript Backend & MongoDB Schemas',
                    'Role-Based Admin Dashboard & Workflows',
                    'Automated Integration Test Suite',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Domain Modeling',
                        description: 'Define entities, state machines, permissions, and API contracts.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Core Platform Sprint',
                        description: 'Implement database schemas, authentication, and core business logic.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Operator Interface & QA',
                        description: 'Ship high-density React workflows validated by end-to-end tests.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Hardening & Handover',
                        description: 'Complete documentation, container setup, and production deployment.',
                    },
                ],
                techStack: ['MongoDB', 'Mongoose', 'Express.js', 'React', 'TypeScript', 'Zod'],
                status: 'published',
                featured: true,
                order: 2,
            },
            {
                title: 'SaaS Platform & Website Engineering',
                slug: 'website-development',
                tagline: 'High-craft web platforms and SaaS portals combining WebGL depth with speed.',
                shortDescription: 'SaaS marketing flagships, customer web portals, interactive 3D showcases, and dynamic MongoDB CMS platforms.',
                fullDescription: 'WEVAXIO pairs editorial typography, React Three Fiber 3D experiences, GSAP scroll choreography, and headless MongoDB CMS capabilities so your SaaS and company web platforms command authority while remaining effortless to update.',
                category: 'Web Platforms',
                iconName: 'Globe',
                accentColor: '#38BDF8',
                layoutVariant: 'spatial-web',
                benefits: [
                    {
                        title: 'Distinctive Product Positioning',
                        description: 'Original spatial layouts and custom 3D motion crafted for software and technology brands.',
                    },
                    {
                        title: 'Dynamic CMS Control',
                        description: 'Update product catalogs, pricing plans, articles, and SEO directly from your admin console.',
                    },
                    {
                        title: 'Technical SEO & Core Web Vitals',
                        description: 'Semantic HTML, automated XML sitemaps, structured metadata, and adaptive asset loading.',
                    },
                ],
                deliverables: [
                    'Interactive 3D & Motion Web Application',
                    'MongoDB-Backed CMS Modules',
                    'Dynamic Sitemap, Robots & SEO Controls',
                    'Responsive Mobile & Tablet Optimization',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Information Architecture',
                        description: 'Structure product pages, demo funnels, and search taxonomy.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Visual System & 3D Direction',
                        description: 'Design typographic rhythm, shaders, and interactive prototypes.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Full-Stack Build & CMS Wiring',
                        description: 'Connect every page, form, and catalog item to Express & MongoDB.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Performance & SEO Verification',
                        description: 'Audit accessibility, metadata, and mobile frame rates prior to launch.',
                    },
                ],
                techStack: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
                status: 'published',
                featured: true,
                order: 3,
            },
            {
                title: 'Mobile Application Development',
                slug: 'mobile-application-development',
                tagline: 'Fluid iOS and Android companion apps synced seamlessly to your SaaS core.',
                shortDescription: 'Cross-platform consumer and enterprise mobile apps with real-time sync, offline resilience, and dedicated backend APIs.',
                fullDescription: 'We design and engineer iOS and Android applications that extend your software products into the palm of your customers and field teams—complete with biometric auth, offline queues, and real-time operational sync.',
                category: 'Mobile Engineering',
                iconName: 'Smartphone',
                accentColor: '#C084FC',
                layoutVariant: 'kinetic-mobile',
                benefits: [
                    {
                        title: 'Unified Codebase, Native Feel',
                        description: '60fps transitions, platform-idiomatic navigation, and shared TypeScript contracts with your backend.',
                    },
                    {
                        title: 'Offline-First Data Handling',
                        description: 'Local persistence and intelligent sync queues keep field teams productive anywhere.',
                    },
                    {
                        title: 'App Store & Play Store Readiness',
                        description: 'End-to-end signing, release pipelines, crash telemetry, and review compliance.',
                    },
                ],
                deliverables: [
                    'iOS & Android Application Binaries',
                    'Interactive Component Library',
                    'Authenticated REST API & Push Service',
                    'Store Submission & Release Guide',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Journey & Gesture Mapping',
                        description: 'Design thumb-friendly navigation and offline failure scenarios.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Interactive Prototype',
                        description: 'Validate ergonomics and transitions on real iOS and Android devices.',
                    },
                    {
                        stepNumber: '03',
                        title: 'App & API Engineering',
                        description: 'Develop mobile client, secure auth, and MongoDB synchronization.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Beta Testing & Store Launch',
                        description: 'Coordinate TestFlight/Internal testing and production store rollout.',
                    },
                ],
                techStack: ['React Native', 'TypeScript', 'Expo', 'Express.js', 'MongoDB', 'JWT Auth'],
                status: 'published',
                featured: true,
                order: 4,
            },
            {
                title: 'UI/UX & Product Design',
                slug: 'ui-ux-product-design',
                tagline: 'Human-centered design systems that turn complex SaaS into clarity.',
                shortDescription: 'Product discovery, wireframing, multi-theme design token architectures, interactive prototypes, and WCAG-accessible interfaces.',
                fullDescription: 'Great software engineering falls flat if users struggle to understand it. We simplify dense enterprise workflows, construct scalable Light & Dark token systems, and craft unmistakable product interfaces rooted in usability.',
                category: 'Product Design',
                iconName: 'Layers',
                accentColor: '#60A5FA',
                layoutVariant: 'editorial-ux',
                benefits: [
                    {
                        title: 'Tokenized Design Systems',
                        description: 'Consistent typography, spacing grids, and 8-state interactive primitives ready for React.',
                    },
                    {
                        title: 'Cognitive De-Cluttering',
                        description: 'Workflows prioritized around real user frequency so critical tasks happen in fewer clicks.',
                    },
                    {
                        title: 'Accessibility by Default',
                        description: 'Keyboard focus management, AA contrast ratios, and clear validation feedback built in.',
                    },
                ],
                deliverables: [
                    'UX Research & Workflow Maps',
                    'Figma Design System & Component Kit',
                    'Interactive Motion Prototypes',
                    'Developer Handoff & CSS Token Spec',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Heuristic Audit & Research',
                        description: 'Identify friction points, user goals, and information hierarchy.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Structural Wireframing',
                        description: 'Map core user journeys across desktop and mobile viewports.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Visual Direction & Tokens',
                        description: 'Establish color, type, spatial grids, and tactile micro-states.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Prototype Testing & Handoff',
                        description: 'Validate usability and deliver production-ready UI specifications.',
                    },
                ],
                techStack: ['Figma', 'Design Tokens', 'Tailwind CSS', 'WCAG 2.1 AA', 'Framer Motion'],
                status: 'published',
                featured: true,
                order: 5,
            },
            {
                title: 'Cloud, Licensing & Implementation Support',
                slug: 'cloud-digital-solutions',
                tagline: 'Dependable cloud deployment, licensing governance, and ongoing enterprise support.',
                shortDescription: 'Cloud migration, containerized deployments, MongoDB Atlas tuning, CI/CD automation, software licensing, and dedicated support.',
                fullDescription: 'WEVAXIO supports organizations across the entire software lifecycle—from cloud architecture setup and on-premise licensing deployments to database indexing, security hardening, and SLA-backed product maintenance.',
                category: 'Cloud & Support',
                iconName: 'CloudCog',
                accentColor: '#38BDF8',
                layoutVariant: 'cloud-mesh',
                benefits: [
                    {
                        title: 'Automated Zero-Downtime Releases',
                        description: 'Reproducible Docker builds and CI/CD pipelines eliminate fragile manual server updates.',
                    },
                    {
                        title: 'Security & Compliance Hardening',
                        description: 'Strict TLS, rate limiting, secret vaulting, and database access policies.',
                    },
                    {
                        title: 'Implementation & Training',
                        description: 'Hands-on onboarding, data migration assistance, and ongoing technical support.',
                    },
                ],
                deliverables: [
                    'Cloud Architecture & Cost Blueprint',
                    'Dockerized Deployment & CI/CD Workflows',
                    'MongoDB Backup & Indexing Plan',
                    'Team Onboarding & Support Runbooks',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Infrastructure Assessment',
                        description: 'Audit workloads, security posture, and deployment constraints.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Target Topology Design',
                        description: 'Design isolated staging/production environments and secret flows.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Automation & Migration',
                        description: 'Implement IaC, container builds, and staged cutover validation.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Observability & Support',
                        description: 'Establish health checks, log aggregation, and SLA support channels.',
                    },
                ],
                techStack: ['Docker', 'Node.js', 'MongoDB Atlas', 'GitHub Actions', 'Cloud Run / AWS'],
                status: 'published',
                featured: true,
                order: 6,
            },
            {
                title: 'Digital Marketing',
                slug: 'digital-marketing',
                tagline: 'Data-driven digital marketing that turns visibility into measurable growth.',
                shortDescription: 'SEO strategy, paid media campaigns, social media management, content marketing, and analytics-backed growth funnels for software and technology businesses.',
                fullDescription: 'WEVAXIO delivers end-to-end digital marketing services tailored for SaaS products, software brands, and technology companies. From technical SEO audits and structured content roadmaps to performance ad campaigns and conversion-optimized landing pages, every strategy is backed by data and aligned with your growth objectives.',
                category: 'Digital Marketing',
                iconName: 'Megaphone',
                accentColor: '#F59E0B',
                layoutVariant: 'modular-matrix',
                benefits: [
                    {
                        title: 'Technical SEO & Organic Growth',
                        description: 'Full-stack SEO covering Core Web Vitals, structured data, semantic content, and backlink architecture to rank and retain.',
                    },
                    {
                        title: 'Performance Ad Campaigns',
                        description: 'Google Ads, Meta, and LinkedIn campaigns engineered for SaaS lead generation with measurable CAC and ROAS targets.',
                    },
                    {
                        title: 'Content Marketing & Authority Building',
                        description: 'Thought-leadership articles, product-led content, and distribution strategies that build long-term brand authority.',
                    },
                ],
                deliverables: [
                    'SEO Audit & Keyword Strategy',
                    'Paid Media Campaign Setup & Optimization',
                    'Monthly Content Calendar & Blog Publishing',
                    'Analytics Dashboard & Monthly Performance Reports',
                ],
                processSteps: [
                    {
                        stepNumber: '01',
                        title: 'Brand & Market Audit',
                        description: 'Analyze current visibility, competitors, and growth opportunities.',
                    },
                    {
                        stepNumber: '02',
                        title: 'Strategy & Channel Planning',
                        description: 'Define target channels, content pillars, and campaign budgets.',
                    },
                    {
                        stepNumber: '03',
                        title: 'Campaign Execution',
                        description: 'Launch SEO, paid, social, and content campaigns simultaneously.',
                    },
                    {
                        stepNumber: '04',
                        title: 'Analytics & Iteration',
                        description: 'Track KPIs, A/B test creatives, and optimize for compounding results.',
                    },
                ],
                techStack: ['Google Ads', 'Meta Ads', 'Google Analytics 4', 'SEMrush', 'Ahrefs', 'HubSpot'],
                status: 'published',
                featured: true,
                order: 7,
            },
        ]);
    }
    // 6. Seed clearly labelled Sample Portfolio Concepts
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
        await Project.insertMany([
            {
                title: 'Aetheris Neural Workspace',
                slug: 'aetheris-neural-workspace',
                category: 'AI-Powered Software',
                summary: 'Sample Concept: Unified enterprise knowledge copilot with verifiable source citations, vector search, and dark obsidian command interface.',
                challenge: 'Technical teams often lose hours searching across scattered wikis, PDF specifications, and ticket threads without verifiable provenance.',
                solution: 'Designed an architectural workspace concept pairing a command-palette query engine with inline citation drawers and evaluation telemetry.',
                architectureNotes: 'MERN orchestration layer managing document chunking jobs, MongoDB metadata filters, streaming SSE responses, and RBAC document scopes.',
                caseStudyBody: 'This illustrative concept demonstrates WEVAXIO’s approach to AI-native software products: zero decorative clutter, instant keyboard navigation, explicit confidence boundaries, and complete auditability.',
                technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Vector Retrieval', 'Framer Motion'],
                deliverables: ['UI/UX System Architecture', 'Interactive Command Workspace', 'RAG API Blueprint'],
                isSample: true,
                clientLabel: 'Sample Concept — AI Product',
                year: '2026',
                status: 'published',
                featured: true,
                order: 1,
            },
            {
                title: 'Vektor SaaS Flagship',
                slug: 'vektor-spatial-flagship',
                category: 'Website & SaaS',
                summary: 'Sample Concept: Interactive 3D SaaS product showcase powered by React Three Fiber, GSAP scroll choreography, and dynamic CMS.',
                challenge: 'Software and deep-tech product companies struggle to explain complex architecture on flat marketing templates.',
                solution: 'Built a scroll-synchronized 3D geometric centerpiece that transitions cleanly between overview, modular breakdown, and technical specs.',
                architectureNotes: 'Adaptive DPR rendering with lazy-loaded WebGL chunks and reduced-motion fallbacks ensures smooth responsiveness across desktop and mobile.',
                caseStudyBody: 'An editorial spatial web blueprint showcasing how custom 3D geometry and strict typographic hierarchy elevate SaaS product storytelling.',
                technologies: ['Three.js', 'React Three Fiber', 'GSAP', 'TypeScript', 'Tailwind CSS'],
                deliverables: ['Custom 3D WebGL Scene', 'Scroll Choreography System', 'CMS Content Model'],
                isSample: true,
                clientLabel: 'Sample Concept — SaaS Web',
                year: '2026',
                status: 'published',
                featured: true,
                order: 2,
            },
            {
                title: 'NexusOps Multi-Tenant Platform',
                slug: 'nexusops-multi-tenant-platform',
                category: 'ERP & Custom Software',
                summary: 'Sample Concept: Full-stack MERN operations control plane with granular RBAC, audit logs, and workflow automation.',
                challenge: 'Growing organizations outgrow spreadsheets and disconnected SaaS tools, creating blind spots across approvals and SLAs.',
                solution: 'Architected a unified control plane consolidating intake, team assignments, notes, and role-scoped reporting in one interface.',
                architectureNotes: 'Layered Express + TypeScript backend enforcing Zod schema validation, MongoDB compound indexes, and JWT permission middleware.',
                caseStudyBody: 'Demonstrates how WEVAXIO engineers custom business software around clean data contracts, predictable API error envelopes, and responsive operator views.',
                technologies: ['MongoDB', 'Express.js', 'React', 'TypeScript', 'JWT RBAC', 'Zod'],
                deliverables: ['REST API Architecture', 'Role-Based Admin Console', 'Automated Test Suite'],
                isSample: true,
                clientLabel: 'Sample Concept — Enterprise SaaS',
                year: '2026',
                status: 'published',
                featured: true,
                order: 3,
            },
            {
                title: 'PulseGrid Mobile Companion',
                slug: 'pulsegrid-mobile-companion',
                category: 'Mobile Apps',
                summary: 'Sample Concept: Cross-platform iOS & Android field diagnostics application with offline queue sync and crisp telemetry UI.',
                challenge: 'Field teams operating in low-connectivity zones need instant access to checklists and schematics without losing unsynced updates.',
                solution: 'Designed a tactile mobile experience with optimistic local mutations, clear sync status indicators, and biometric sign-in.',
                architectureNotes: 'Shared TypeScript validation contracts between React Native client and Express REST endpoints backed by MongoDB.',
                caseStudyBody: 'Illustrates WEVAXIO’s mobile engineering discipline—prioritizing thumb ergonomics, battery-conscious background sync, and resilient error recovery.',
                technologies: ['React Native', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
                deliverables: ['Mobile UI Kit', 'Offline Sync Architecture', 'REST Backend Integration'],
                isSample: true,
                clientLabel: 'Sample Concept — Mobile Product',
                year: '2026',
                status: 'published',
                featured: false,
                order: 4,
            },
        ]);
    }
    // 7. Seed Blog / Insights articles
    const blogCount = await BlogPost.countDocuments();
    if (blogCount === 0) {
        await BlogPost.insertMany([
            {
                title: 'Architecting Multi-Tenant SaaS Products on the MERN Stack',
                slug: 'architecting-multi-tenant-saas-on-mern',
                excerpt: 'How MongoDB, Express, React, and TypeScript power scalable B2B SaaS subscriptions with strict role isolation and modular billing.',
                content: `## Engineering SaaS Products That Scale Cleanly

Building a commercial software product requires more than shipping screens—it requires reliable tenant boundaries, flexible pricing models, and clean API contracts.

### Key Architectural Pillars

1. **Role-Based Access Control (RBAC)**: Every admin and workspace endpoint verifies explicit permissions rather than relying on client-side checks.
2. **Modular Domain Services**: Decoupling billing, product catalogs, and demo/lead workflows keeps new product launches predictable.
3. **Transparent Product Readiness**: Honest release stages and structured onboarding build lasting trust with enterprise buyers.`,
                category: 'SaaS Architecture',
                tags: ['SaaS', 'MERN', 'TypeScript', 'Multi-Tenant'],
                authorName: 'WEVAXIO Product Team',
                authorRole: 'Software Architecture Desk',
                readTimeMinutes: 5,
                status: 'published',
                publishedAt: new Date(),
                seo: {
                    title: 'Architecting Multi-Tenant SaaS Products on MERN | WEVAXIO',
                    description: 'Explore how WEVAXIO engineers scalable SaaS and enterprise software products with MongoDB, Express, React, and Node.js.',
                    ogImage: '',
                },
            },
            {
                title: 'Designing AI-Powered Business Software People Actually Trust',
                slug: 'designing-ai-business-software-people-trust',
                excerpt: 'Why effective AI software focuses on verifiable citations, workflow guardrails, and clear ROI rather than gimmicks.',
                content: `## Beyond Generic AI Chat Widgets

Businesses adopting AI inside CRM, ERP, and billing systems need verifiable outputs—not unpredictable guesses.

### Three Design Rules We Follow

- **Verifiable Provenance**: Surface source records alongside automated summaries.
- **Schema Guardrails**: Enforce Zod validation across every AI-triggered action.
- **Human Approval Loops**: Keep critical financial, customer, and inventory updates reviewable.`,
                category: 'AI Software',
                tags: ['AI UX', 'Enterprise Software', 'Automation'],
                authorName: 'WEVAXIO AI Systems',
                authorRole: 'Applied AI Engineering',
                readTimeMinutes: 4,
                status: 'published',
                publishedAt: new Date(Date.now() - 86400000 * 4),
                seo: {
                    title: 'Designing AI-Powered Business Software | WEVAXIO',
                    description: 'How WEVAXIO embeds reliable AI intelligence into CRM, ERP, and enterprise software products.',
                    ogImage: '',
                },
            },
        ]);
    }
    // 8. Seed SEO Entries for the new site structure (no /careers)
    await SeoEntry.deleteOne({ pageKey: 'careers' }).catch(() => undefined);
    const seoEntries = [
        {
            pageKey: 'home',
            routePath: '/',
            title: 'WEVAXIO — Software Products, SaaS & Technology Solutions',
            description: 'WEVAXIO builds, develops, and provides ready-made software products, SaaS subscriptions, AI software, and custom enterprise technology solutions.',
            keywords: ['WEVAXIO', 'SaaS products', 'business software', 'CRM', 'ERP', 'custom software'],
            structuredDataType: 'Organization',
        },
        {
            pageKey: 'products',
            routePath: '/products',
            title: 'Software Products — CRM, ERP, Billing, E-Commerce & AI | WEVAXIO',
            description: 'Explore WEVAXIO software products across CRM, ERP, School Management, E-Commerce, Inventory, Billing, HR, AI-Powered, and Custom Business Software.',
            keywords: ['CRM software', 'ERP software', 'School management software', 'Billing software'],
        },
        {
            pageKey: 'solutions',
            routePath: '/solutions',
            title: 'Our Solutions — SaaS, Licensing & Enterprise Software | WEVAXIO',
            description: 'Ready-made software products, SaaS subscriptions, custom software development, enterprise licensing, and implementation support.',
            keywords: ['SaaS solutions', 'software licensing', 'enterprise software solutions'],
        },
        {
            pageKey: 'services',
            routePath: '/services',
            title: 'Services — Custom Software, AI, Web, Mobile & Cloud | WEVAXIO',
            description: 'Full-cycle engineering services spanning custom software development, AI integration, web platforms, mobile apps, UI/UX, and cloud support.',
            keywords: ['custom software development', 'AI engineering', 'cloud support'],
        },
        {
            pageKey: 'industries',
            routePath: '/industries',
            title: 'Industries We Serve | WEVAXIO Software & Technology Solutions',
            description: 'Discover how WEVAXIO empowers startups, retail, education, healthcare, manufacturing, and enterprises with tailored software products.',
            keywords: ['industry software solutions', 'retail ERP', 'school management platform'],
        },
        {
            pageKey: 'pricing',
            routePath: '/pricing',
            title: 'Pricing & Plans — SaaS Subscriptions & Software Licensing | WEVAXIO',
            description: 'Transparent SaaS early-access plans, enterprise software licensing, and custom software project models from WEVAXIO.',
            keywords: ['WEVAXIO pricing', 'SaaS plans', 'enterprise software licensing'],
        },
        {
            pageKey: 'portfolio',
            routePath: '/portfolio',
            title: 'Portfolio & Case Studies | WEVAXIO',
            description: 'Explore WEVAXIO architectural concepts, software blueprints, and technical case studies.',
            keywords: ['WEVAXIO portfolio', 'software case studies'],
        },
        {
            pageKey: 'about',
            routePath: '/about',
            title: 'About WEVAXIO — Software Products & Technology Company',
            description: 'Learn how WEVAXIO builds, licenses, and supports modern software products and custom technology solutions since 2019.',
            keywords: ['About WEVAXIO', 'software products company'],
        },
        {
            pageKey: 'contact',
            routePath: '/contact',
            title: 'Contact WEVAXIO — Sales, Licensing & Custom Enquiries',
            description: 'Reach WEVAXIO for software product enquiries, enterprise licensing, custom development, or WhatsApp consultation.',
            keywords: ['Contact WEVAXIO', 'software sales inquiry'],
        },
        {
            pageKey: 'request-demo',
            routePath: '/request-demo',
            title: 'Request a Product Demo | WEVAXIO',
            description: 'Schedule a live guided walkthrough of WEVAXIO CRM, ERP, AI, Commerce, Billing, or custom software solutions.',
            keywords: ['request software demo', 'WEVAXIO product walkthrough'],
        },
        {
            pageKey: 'blog',
            routePath: '/blog',
            title: 'Insights & Product Engineering Notes | WEVAXIO',
            description: 'Technical articles on SaaS architecture, AI business software, and modern MERN engineering.',
            keywords: ['WEVAXIO blog', 'SaaS architecture'],
        },
        {
            pageKey: 'privacy',
            routePath: '/privacy',
            title: 'Privacy Policy | WEVAXIO',
            description: 'How WEVAXIO collects and protects customer enquiry, demo, and subscription data.',
            keywords: ['WEVAXIO privacy policy'],
        },
        {
            pageKey: 'terms',
            routePath: '/terms',
            title: 'Terms & Conditions | WEVAXIO',
            description: 'Terms governing WEVAXIO software products, SaaS subscriptions, and services.',
            keywords: ['WEVAXIO terms and conditions'],
        },
    ];
    for (const entry of seoEntries) {
        await SeoEntry.updateOne({ pageKey: entry.pageKey }, { $setOnInsert: entry }, { upsert: true });
    }
}
