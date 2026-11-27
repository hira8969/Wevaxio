import { z } from 'zod';
const objectIdString = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid MongoDB ObjectId');
export const idParamSchema = z.object({
    id: objectIdString,
});
export const slugParamSchema = z.object({
    slug: z.string().min(1).max(160),
});
export const pageKeyParamSchema = z.object({
    pageKey: z.string().min(1).max(60),
});
// Auth & User management
export const loginSchema = z.object({
    email: z.string().trim().email('Valid email is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});
export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters').max(100),
});
export const createUserSchema = z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email(),
    password: z.string().min(8).max(100),
    role: z.enum(['super_admin', 'admin', 'editor', 'viewer']).default('editor'),
});
export const updateUserSchema = z.object({
    name: z.string().trim().min(2).max(120).optional(),
    role: z.enum(['super_admin', 'admin', 'editor', 'viewer']).optional(),
    isActive: z.boolean().optional(),
});
// Public Contact Enquiry
export const createEnquirySchema = z.object({
    name: z.string().trim().min(2, 'Please provide your name').max(120),
    email: z.string().trim().email('Please provide a valid email address'),
    phone: z.string().trim().max(40).optional().default(''),
    company: z.string().trim().max(120).optional().default(''),
    serviceInterest: z.string().trim().max(120).optional().default('General Inquiry'),
    budgetRange: z.string().trim().max(80).optional().default('Undecided'),
    message: z
        .string()
        .trim()
        .min(10, 'Please describe your requirements (at least 10 characters)')
        .max(4000),
    sourcePage: z.string().trim().max(120).optional().default('/contact'),
});
export const updateEnquirySchema = z.object({
    status: z.enum(['new', 'in_review', 'contacted', 'qualified', 'archived']).optional(),
    note: z.string().trim().min(1).max(2000).optional(),
});
// Newsletter
export const newsletterSubscribeSchema = z.object({
    email: z.string().trim().email('Valid email is required'),
    source: z.string().trim().max(60).optional().default('footer'),
});
// Software Products
export const PRODUCT_CATEGORIES = [
    'CRM Software',
    'ERP Software',
    'School Management Software',
    'E-Commerce Software',
    'Inventory Management Software',
    'Billing & Accounting Software',
    'HR Management Software',
    'AI-Powered Software',
    'Custom Business Software',
];
export const softwareProductUpsertSchema = z.object({
    name: z.string().trim().min(2).max(160),
    slug: z.string().trim().max(180).optional(),
    category: z.enum(PRODUCT_CATEGORIES),
    tagline: z.string().trim().max(240).optional().default(''),
    shortDescription: z.string().trim().min(10).max(500),
    fullDescription: z.string().trim().min(20).max(12000),
    features: z.array(z.string()).optional().default([]),
    modules: z.array(z.string()).optional().default([]),
    industries: z.array(z.string()).optional().default([]),
    deploymentOptions: z.array(z.string()).optional().default(['Cloud SaaS', 'On-Premise License']),
    techStack: z.array(z.string()).optional().default(['MongoDB', 'Express.js', 'React', 'Node.js']),
    releaseStage: z
        .enum(['in_development', 'beta', 'waitlist', 'ready'])
        .optional()
        .default('in_development'),
    releaseNotice: z.string().trim().max(400).optional(),
    startingPriceLabel: z.string().trim().max(100).optional().default('Early Access / Custom Quote'),
    thumbnailUrl: z.string().optional().default(''),
    status: z.enum(['draft', 'published']).optional().default('published'),
    featured: z.boolean().optional().default(true),
    order: z.coerce.number().int().optional().default(0),
    seo: z
        .object({
        title: z.string().optional().default(''),
        description: z.string().optional().default(''),
        ogImage: z.string().optional().default(''),
    })
        .optional()
        .default({ title: '', description: '', ogImage: '' }),
});
// Pricing Plans
export const pricingPlanUpsertSchema = z.object({
    name: z.string().trim().min(2).max(140),
    slug: z.string().trim().max(160).optional(),
    productId: objectIdString.optional(),
    productName: z.string().trim().max(140).optional().default('WEVAXIO Suite'),
    tierType: z
        .enum(['saas_subscription', 'software_license', 'custom_enterprise'])
        .optional()
        .default('saas_subscription'),
    monthlyPrice: z.coerce.number().min(0).default(0),
    annualPrice: z.coerce.number().min(0).default(0),
    currency: z.string().trim().max(8).optional().default('USD'),
    billingCycleLabel: z.string().trim().max(80).optional().default('per workspace / month'),
    description: z.string().trim().min(10).max(600),
    features: z.array(z.string()).optional().default([]),
    availabilityStatus: z
        .enum(['pre_order', 'custom_quote', 'available'])
        .optional()
        .default('pre_order'),
    highlighted: z.boolean().optional().default(false),
    ctaLabel: z.string().trim().max(80).optional().default('Reserve Early Access'),
    status: z.enum(['draft', 'published']).optional().default('published'),
    order: z.coerce.number().int().optional().default(0),
});
// Demo Requests
export const createDemoRequestSchema = z.object({
    fullName: z.string().trim().min(2, 'Full name is required').max(120),
    email: z.string().trim().email('Valid email is required'),
    phone: z.string().trim().max(40).optional().default(''),
    company: z.string().trim().min(2, 'Company or organization name is required').max(140),
    productInterest: z.string().trim().min(2, 'Please select a product or solution').max(160),
    deploymentPreference: z
        .enum(['Cloud SaaS', 'On-Premise License', 'Custom Build'])
        .optional()
        .default('Cloud SaaS'),
    teamSize: z.string().trim().max(60).optional().default('10–50 users'),
    preferredDate: z.string().trim().max(80).optional().default(''),
    notes: z.string().trim().max(3000).optional().default(''),
});
export const updateDemoRequestSchema = z.object({
    status: z.enum(['pending', 'scheduled', 'completed', 'cancelled']).optional(),
    assignedOwner: z.string().trim().max(120).optional(),
    internalNotes: z.string().trim().max(2000).optional(),
});
// Customers
export const customerUpsertSchema = z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email(),
    phone: z.string().trim().max(40).optional().default(''),
    company: z.string().trim().max(140).optional().default(''),
    industry: z.string().trim().max(80).optional().default('Technology'),
    country: z.string().trim().max(80).optional().default('India'),
    segment: z.enum(['startup', 'smb', 'enterprise']).optional().default('smb'),
    accountStatus: z.enum(['lead', 'trial', 'active', 'churned']).optional().default('lead'),
    notes: z.string().trim().max(2000).optional().default(''),
    totalSpent: z.coerce.number().min(0).optional().default(0),
});
// Orders & Subscriptions
export const createPublicOrderSchema = z.object({
    customerName: z.string().trim().min(2, 'Full name is required').max(120),
    customerEmail: z.string().trim().email('Valid email is required'),
    company: z.string().trim().max(140).optional().default(''),
    phone: z.string().trim().max(40).optional().default(''),
    planId: objectIdString.optional(),
    planName: z.string().trim().min(2).max(160),
    productName: z.string().trim().min(2).max(160),
    orderType: z
        .enum(['saas_subscription', 'software_license', 'custom_implementation'])
        .optional()
        .default('saas_subscription'),
    billingCycle: z.enum(['monthly', 'annual', 'one_time']).optional().default('monthly'),
    amount: z.coerce.number().min(0).optional().default(0),
    currency: z.string().trim().max(8).optional().default('USD'),
    notes: z.string().trim().max(2000).optional().default(''),
});
export const adminOrderUpdateSchema = z.object({
    orderStatus: z.enum(['pending_review', 'approved', 'fulfilled', 'cancelled']).optional(),
    subscriptionStatus: z.enum(['inactive', 'trialing', 'active', 'paused', 'cancelled']).optional(),
    amount: z.coerce.number().min(0).optional(),
    renewalDate: z.string().optional(),
    notes: z.string().trim().max(2000).optional(),
});
// Service
export const serviceUpsertSchema = z.object({
    title: z.string().trim().min(2).max(140),
    slug: z.string().trim().max(160).optional(),
    tagline: z.string().trim().max(240).optional().default(''),
    shortDescription: z.string().trim().min(10).max(500),
    fullDescription: z.string().trim().min(20).max(10000),
    category: z.string().trim().max(80).optional().default('Engineering'),
    iconName: z.string().trim().max(60).optional().default('Cpu'),
    accentColor: z.string().trim().max(30).optional().default('#2563EB'),
    layoutVariant: z
        .enum([
        'neural-grid',
        'modular-matrix',
        'spatial-web',
        'kinetic-mobile',
        'editorial-ux',
        'cloud-mesh',
    ])
        .optional()
        .default('modular-matrix'),
    benefits: z
        .array(z.object({ title: z.string().min(1), description: z.string().min(1) }))
        .optional()
        .default([]),
    deliverables: z.array(z.string()).optional().default([]),
    processSteps: z
        .array(z.object({
        stepNumber: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
    }))
        .optional()
        .default([]),
    techStack: z.array(z.string()).optional().default([]),
    heroImage: z.string().optional().default(''),
    seo: z
        .object({
        title: z.string().optional().default(''),
        description: z.string().optional().default(''),
        ogImage: z.string().optional().default(''),
    })
        .optional()
        .default({ title: '', description: '', ogImage: '' }),
    status: z.enum(['draft', 'published']).optional().default('published'),
    featured: z.boolean().optional().default(true),
    order: z.coerce.number().int().optional().default(0),
});
// Project / Portfolio
export const projectUpsertSchema = z.object({
    title: z.string().trim().min(2).max(160),
    slug: z.string().trim().max(180).optional(),
    category: z.string().trim().min(2).max(80),
    summary: z.string().trim().min(10).max(500),
    challenge: z.string().trim().max(5000).optional().default(''),
    solution: z.string().trim().max(5000).optional().default(''),
    architectureNotes: z.string().trim().max(5000).optional().default(''),
    caseStudyBody: z.string().trim().max(15000).optional().default(''),
    thumbnailUrl: z.string().optional().default(''),
    galleryUrls: z.array(z.string()).optional().default([]),
    technologies: z.array(z.string()).optional().default([]),
    deliverables: z.array(z.string()).optional().default([]),
    isSample: z.boolean().optional().default(true),
    clientLabel: z.string().trim().max(140).optional().default('Sample Concept'),
    year: z.string().trim().max(12).optional().default('2026'),
    liveUrl: z.string().trim().max(300).optional().default(''),
    status: z.enum(['draft', 'published']).optional().default('published'),
    featured: z.boolean().optional().default(true),
    order: z.coerce.number().int().optional().default(0),
    seo: z
        .object({
        title: z.string().optional().default(''),
        description: z.string().optional().default(''),
        ogImage: z.string().optional().default(''),
    })
        .optional()
        .default({ title: '', description: '', ogImage: '' }),
});
// Blog Post
export const blogUpsertSchema = z.object({
    title: z.string().trim().min(3).max(200),
    slug: z.string().trim().max(220).optional(),
    excerpt: z.string().trim().min(10).max(600),
    content: z.string().trim().min(20).max(30000),
    coverImage: z.string().optional().default(''),
    category: z.string().trim().max(80).optional().default('Engineering'),
    tags: z.array(z.string()).optional().default([]),
    authorName: z.string().trim().max(100).optional().default('WEVAXIO Editorial'),
    authorRole: z.string().trim().max(100).optional().default('Systems & Product Team'),
    readTimeMinutes: z.coerce.number().int().min(1).max(60).optional().default(5),
    status: z.enum(['draft', 'published']).optional().default('draft'),
    seo: z
        .object({
        title: z.string().optional().default(''),
        description: z.string().optional().default(''),
        ogImage: z.string().optional().default(''),
    })
        .optional()
        .default({ title: '', description: '', ogImage: '' }),
});
// SEO Entry
export const seoUpsertSchema = z.object({
    pageKey: z.string().trim().min(1).max(60),
    routePath: z.string().trim().min(1).max(120),
    title: z.string().trim().min(2).max(180),
    description: z.string().trim().min(10).max(360),
    keywords: z.array(z.string()).optional().default([]),
    ogImage: z.string().optional().default('/wevaxio-logo.png'),
    noIndex: z.boolean().optional().default(false),
    structuredDataType: z.string().trim().max(80).optional().default('WebPage'),
});
// Testimonial
export const testimonialUpsertSchema = z.object({
    quote: z.string().trim().min(10).max(1000),
    authorName: z.string().trim().min(2).max(120),
    authorTitle: z.string().trim().min(2).max(120),
    companyName: z.string().trim().min(2).max(120),
    isVerifiedReal: z.boolean().optional().default(false),
    status: z.enum(['draft', 'published']).optional().default('draft'),
    order: z.coerce.number().int().optional().default(0),
});
// Site Settings
export const siteSettingsUpdateSchema = z.object({
    siteName: z.string().trim().min(1).max(80).optional(),
    tagline: z.string().trim().min(1).max(200).optional(),
    heroEyebrow: z.string().trim().max(200).optional(),
    heroHeadline: z.string().trim().min(2).max(240).optional(),
    heroIntro: z.string().trim().min(10).max(1000).optional(),
    heroPrimaryCtaLabel: z.string().trim().max(80).optional(),
    heroPrimaryCtaPath: z.string().trim().max(120).optional(),
    heroSecondaryCtaLabel: z.string().trim().max(80).optional(),
    heroSecondaryCtaPath: z.string().trim().max(120).optional(),
    expertiseHeading: z.string().trim().max(240).optional(),
    expertiseSummary: z.string().trim().max(1000).optional(),
    whyChooseHeading: z.string().trim().max(240).optional(),
    whyChooseItems: z
        .array(z.object({
        code: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
    }))
        .optional(),
    visionTitle: z.string().trim().max(120).optional(),
    visionText: z.string().trim().max(1000).optional(),
    missionTitle: z.string().trim().max(120).optional(),
    missionText: z.string().trim().max(1000).optional(),
    capabilities: z
        .array(z.object({
        category: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
        stack: z.array(z.string()),
    }))
        .optional(),
    contactHeading: z.string().trim().max(240).optional(),
    contactSubheading: z.string().trim().max(1000).optional(),
    phone: z.string().trim().max(40).optional(),
    whatsappNumber: z.string().trim().max(30).optional(),
    email: z.string().trim().email().optional(),
    address: z.string().trim().max(300).optional(),
    officeHours: z.string().trim().max(120).optional(),
    navLinks: z
        .array(z.object({
        label: z.string().min(1),
        path: z.string().min(1),
        order: z.coerce.number().int(),
        visible: z.boolean(),
    }))
        .optional(),
    footerDescription: z.string().trim().max(600).optional(),
    footerColumns: z
        .array(z.object({
        heading: z.string().min(1),
        links: z.array(z.object({ label: z.string().min(1), path: z.string().min(1) })),
    }))
        .optional(),
    socialLinks: z
        .array(z.object({ platform: z.string().min(1), url: z.string().min(1) }))
        .optional(),
    copyrightText: z.string().trim().max(160).optional(),
    heroMediaUrl: z.string().optional(),
    aboutMediaUrl: z.string().optional(),
    seoDefaults: z
        .object({
        title: z.string().min(1),
        description: z.string().min(1),
        ogImage: z.string().optional().default('/wevaxio-logo.png'),
        siteUrl: z.string().min(1),
        robotsAllowAll: z.boolean(),
        robotsCustomRules: z.string().optional().default(''),
    })
        .optional(),
});
