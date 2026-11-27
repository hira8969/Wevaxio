import mongoose, { Schema } from 'mongoose';
const siteSettingsSchema = new Schema({
    key: { type: String, required: true, unique: true, default: 'default' },
    siteName: { type: String, required: true, default: 'WEVAXIO' },
    tagline: { type: String, required: true, default: 'The Future Has a New Interface.' },
    heroEyebrow: {
        type: String,
        default: 'Software Products, SaaS & Technology Solutions — Est. 2019',
    },
    heroHeadline: { type: String, required: true, default: 'The Future Has a New Interface.' },
    heroIntro: {
        type: String,
        required: true,
        default: 'WEVAXIO builds, develops, licenses, and delivers scalable SaaS platforms, business software products, AI-powered enterprise tools, and custom digital solutions for ambitious organizations.',
    },
    heroPrimaryCtaLabel: { type: String, default: 'Explore Software Products' },
    heroPrimaryCtaPath: { type: String, default: '/products' },
    heroSecondaryCtaLabel: { type: String, default: 'Request a Demo' },
    heroSecondaryCtaPath: { type: String, default: '/request-demo' },
    expertiseHeading: {
        type: String,
        default: 'Software products and technology solutions engineered for modern operations.',
    },
    expertiseSummary: {
        type: String,
        default: 'From ready-made business platforms and cloud SaaS subscriptions to custom enterprise engineering, licensing, and implementation support.',
    },
    whyChooseHeading: { type: String, default: 'Why Leading Teams Partner With WEVAXIO' },
    whyChooseItems: {
        type: [
            new Schema({
                code: { type: String, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
            }, { _id: false }),
        ],
        default: [
            {
                code: '01',
                title: 'First-Principles Architecture',
                description: 'Every product starts with clear system boundaries, clean data contracts, and maintainable TypeScript codebases built for long-term evolution.',
            },
            {
                code: '02',
                title: 'AI-Native Product Thinking',
                description: 'We integrate automation, retrieval pipelines, and intelligent workflows directly into real operational interfaces instead of bolt-on gimmicks.',
            },
            {
                code: '03',
                title: 'Spatial & Motion Craft',
                description: 'Interactive WebGL, calibrated GSAP choreography, and sub-200ms UI feedback make complex platforms effortless to navigate.',
            },
            {
                code: '04',
                title: 'Transparent Engineering Cadence',
                description: 'Direct communication, structured milestone reviews, automated verification, and full documentation from kickoff through cloud launch.',
            },
        ],
    },
    visionTitle: { type: String, default: 'Our Vision' },
    visionText: {
        type: String,
        default: 'To define the next standard of human-software interaction where intelligent automation and expressive spatial interfaces feel seamless, trustworthy, and unmistakably purposeful.',
    },
    missionTitle: { type: String, default: 'Our Mission' },
    missionText: {
        type: String,
        default: 'To help ambitious organizations replace fragmented legacy tools with custom-engineered AI, web, mobile, and cloud platforms designed with rigor and clarity.',
    },
    capabilities: {
        type: [
            new Schema({
                category: { type: String, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                stack: { type: [String], default: [] },
            }, { _id: false }),
        ],
        default: [
            {
                category: 'Intelligence',
                title: 'Applied AI & Machine Learning',
                description: 'LLM orchestration, RAG knowledge engines, inference APIs, and workflow automation.',
                stack: ['Python / Node.js', 'Vector Search', 'Agent Workflows', 'Evaluation Pipelines'],
            },
            {
                category: 'Core Systems',
                title: 'MERN & Full-Stack Engineering',
                description: 'Type-safe REST & GraphQL backends, RBAC security, and real-time collaborative apps.',
                stack: ['MongoDB', 'Express.js', 'React 19', 'TypeScript'],
            },
            {
                category: 'Spatial Web',
                title: 'Interactive 3D & Motion Systems',
                description: 'WebGL scenes, custom shaders, scroll choreography, and responsive micro-interactions.',
                stack: ['Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion'],
            },
            {
                category: 'Infrastructure',
                title: 'Cloud & Mobile Platforms',
                description: 'Cross-platform iOS/Android products, CI/CD pipelines, observability, and API gateways.',
                stack: ['React Native', 'Docker', 'Cloud Run / AWS', 'Telemetry'],
            },
        ],
    },
    contactHeading: { type: String, default: 'Build Your Next Interface With Us' },
    contactSubheading: {
        type: String,
        default: 'Share your technical goals or product vision. Our engineering and design leads respond within one business day.',
    },
    phone: { type: String, default: '+91 7065757279' },
    whatsappNumber: { type: String, default: '917065757279' },
    email: { type: String, default: 'hello@wevaxio.com' },
    address: {
        type: String,
        default: 'Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha 751001, India',
    },
    officeHours: { type: String, default: 'Mon – Sat · 10:00 – 18:30 IST' },
    navLinks: {
        type: [
            new Schema({
                label: { type: String, required: true },
                path: { type: String, required: true },
                order: { type: Number, required: true },
                visible: { type: Boolean, default: true },
            }, { _id: false }),
        ],
        default: [
            { label: 'Home', path: '/', order: 1, visible: true },
            { label: 'Products', path: '/products', order: 2, visible: true },
            { label: 'Solutions', path: '/solutions', order: 3, visible: true },
            { label: 'Services', path: '/services', order: 4, visible: true },
            { label: 'Industries', path: '/industries', order: 5, visible: true },
            { label: 'Pricing', path: '/pricing', order: 6, visible: true },
            { label: 'Portfolio', path: '/portfolio', order: 7, visible: true },
            { label: 'About', path: '/about', order: 8, visible: true },
            { label: 'Contact', path: '/contact', order: 9, visible: true },
        ],
    },
    footerDescription: {
        type: String,
        default: 'WEVAXIO is a software products, SaaS, and technology solutions company building CRM, ERP, AI, commerce, billing, and custom enterprise platforms since 2019.',
    },
    footerColumns: {
        type: [
            new Schema({
                heading: { type: String, required: true },
                links: {
                    type: [
                        new Schema({
                            label: { type: String, required: true },
                            path: { type: String, required: true },
                        }, { _id: false }),
                    ],
                    default: [],
                },
            }, { _id: false }),
        ],
        default: [
            {
                heading: 'Software & Solutions',
                links: [
                    { label: 'Software Products', path: '/products' },
                    { label: 'Interactive Prototypes', path: '/prototypes' },
                    { label: 'Our Solutions', path: '/solutions' },
                    { label: 'Services', path: '/services' },
                    { label: 'Industries We Serve', path: '/industries' },
                    { label: 'Pricing & Plans', path: '/pricing' },
                ],
            },
            {
                heading: 'Company',
                links: [
                    { label: 'Portfolio & Case Studies', path: '/portfolio' },
                    { label: 'About WEVAXIO', path: '/about' },
                    { label: 'Blog & Insights', path: '/blog' },
                    { label: 'Request a Demo', path: '/request-demo' },
                    { label: 'Contact Us', path: '/contact' },
                ],
            },
            {
                heading: 'Platform & Legal',
                links: [
                    { label: 'Admin Console', path: '/admin' },
                    { label: 'Privacy Policy', path: '/privacy' },
                    { label: 'Terms & Conditions', path: '/terms' },
                ],
            },
        ],
    },
    socialLinks: {
        type: [
            new Schema({
                platform: { type: String, required: true },
                url: { type: String, required: true },
            }, { _id: false }),
        ],
        default: [
            { platform: 'LinkedIn', url: 'https://www.linkedin.com' },
            { platform: 'GitHub', url: 'https://github.com' },
            { platform: 'X', url: 'https://x.com' },
        ],
    },
    copyrightText: { type: String, default: '© 2026 WEVAXIO. All rights reserved.' },
    heroMediaUrl: { type: String, default: '' },
    aboutMediaUrl: { type: String, default: '' },
    seoDefaults: {
        title: { type: String, default: 'WEVAXIO — The Future Has a New Interface.' },
        description: {
            type: String,
            default: 'WEVAXIO is a technology studio specializing in Artificial Intelligence, Custom Software, Web & Mobile Apps, UI/UX Design, and Cloud Digital Solutions.',
        },
        ogImage: { type: String, default: '/wevaxio-logo.png' },
        siteUrl: { type: String, default: 'https://wevaxio.com' },
        robotsAllowAll: { type: Boolean, default: true },
        robotsCustomRules: { type: String, default: '' },
    },
}, { timestamps: true });
export const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);
