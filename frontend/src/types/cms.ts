export type UserRole = 'super_admin' | 'admin' | 'editor' | 'viewer';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: string[];
  isActive: boolean;
  lastLoginAt?: string;
  createdAt?: string;
}

export interface NavLinkItem {
  label: string;
  path: string;
  order: number;
  visible: boolean;
}

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; path: string }>;
}

export interface WhyChooseItem {
  code: string;
  title: string;
  description: string;
}

export interface CapabilityItem {
  category: string;
  title: string;
  description: string;
  stack: string[];
}

export interface SiteSettings {
  _id?: string;
  siteName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroIntro: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaPath: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaPath: string;
  expertiseHeading: string;
  expertiseSummary: string;
  whyChooseHeading: string;
  whyChooseItems: WhyChooseItem[];
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionText: string;
  capabilities: CapabilityItem[];
  contactHeading: string;
  contactSubheading: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  officeHours: string;
  navLinks: NavLinkItem[];
  footerDescription: string;
  footerColumns: FooterColumn[];
  socialLinks: Array<{ platform: string; url: string }>;
  copyrightText: string;
  heroMediaUrl: string;
  aboutMediaUrl: string;
  seoDefaults: {
    title: string;
    description: string;
    ogImage: string;
    siteUrl: string;
    robotsAllowAll: boolean;
    robotsCustomRules: string;
  };
}

export type ProductCategory =
  | 'CRM Software'
  | 'ERP Software'
  | 'School Management Software'
  | 'E-Commerce Software'
  | 'Inventory Management Software'
  | 'Billing & Accounting Software'
  | 'HR Management Software'
  | 'AI-Powered Software'
  | 'Custom Business Software';

export type ReleaseStage = 'in_development' | 'beta' | 'waitlist' | 'ready';

export interface SoftwareProductItem {
  _id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  modules: string[];
  industries: string[];
  deploymentOptions: string[];
  techStack: string[];
  releaseStage: ReleaseStage;
  releaseNotice: string;
  startingPriceLabel: string;
  thumbnailUrl: string;
  status: 'draft' | 'published';
  featured: boolean;
  order: number;
  seo: { title: string; description: string; ogImage: string };
}

export type PlanTierType = 'saas_subscription' | 'software_license' | 'custom_enterprise';
export type PlanAvailability = 'pre_order' | 'custom_quote' | 'available';

export interface PricingPlanItem {
  _id: string;
  name: string;
  slug: string;
  productId?: string;
  productName: string;
  tierType: PlanTierType;
  monthlyPrice: number;
  annualPrice: number;
  currency: string;
  billingCycleLabel: string;
  description: string;
  features: string[];
  availabilityStatus: PlanAvailability;
  highlighted: boolean;
  ctaLabel: string;
  status: 'draft' | 'published';
  order: number;
}

export type DemoStatus = 'pending' | 'scheduled' | 'completed' | 'cancelled';

export interface DemoRequestItem {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  productInterest: string;
  deploymentPreference: 'Cloud SaaS' | 'On-Premise License' | 'Custom Build';
  teamSize: string;
  preferredDate: string;
  notes: string;
  status: DemoStatus;
  assignedOwner: string;
  internalNotes: string;
  createdAt: string;
}

export type CustomerSegment = 'startup' | 'smb' | 'enterprise';
export type AccountStatus = 'lead' | 'trial' | 'active' | 'churned';

export interface CustomerItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  country: string;
  segment: CustomerSegment;
  accountStatus: AccountStatus;
  notes: string;
  totalSpent: number;
  createdAt: string;
}

export type OrderType = 'saas_subscription' | 'software_license' | 'custom_implementation';
export type OrderStatus = 'pending_review' | 'approved' | 'fulfilled' | 'cancelled';
export type SubscriptionStatus = 'inactive' | 'trialing' | 'active' | 'paused' | 'cancelled';

export interface OrderItem {
  _id: string;
  orderNumber: string;
  customerId?: string;
  customerName: string;
  customerEmail: string;
  company: string;
  phone: string;
  planId?: string;
  planName: string;
  productName: string;
  orderType: OrderType;
  billingCycle: 'monthly' | 'annual' | 'one_time';
  amount: number;
  currency: string;
  orderStatus: OrderStatus;
  subscriptionStatus: SubscriptionStatus;
  renewalDate?: string;
  notes: string;
  createdAt: string;
}

export type ServiceLayoutVariant =
  | 'neural-grid'
  | 'modular-matrix'
  | 'spatial-web'
  | 'kinetic-mobile'
  | 'editorial-ux'
  | 'cloud-mesh';

export interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  iconName: string;
  accentColor: string;
  layoutVariant: ServiceLayoutVariant;
  benefits: Array<{ title: string; description: string }>;
  deliverables: string[];
  processSteps: Array<{ stepNumber: string; title: string; description: string }>;
  techStack: string[];
  heroImage: string;
  seo: { title: string; description: string; ogImage: string };
  status: 'draft' | 'published';
  featured: boolean;
  order: number;
}

export interface ProjectItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureNotes: string;
  caseStudyBody: string;
  thumbnailUrl: string;
  galleryUrls: string[];
  technologies: string[];
  deliverables: string[];
  isSample: boolean;
  clientLabel: string;
  year: string;
  liveUrl: string;
  status: 'draft' | 'published';
  featured: boolean;
  order: number;
  seo: { title: string; description: string; ogImage: string };
}

export interface BlogPostItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  authorName: string;
  authorRole: string;
  readTimeMinutes: number;
  status: 'draft' | 'published';
  publishedAt?: string;
  createdAt: string;
  seo: { title: string; description: string; ogImage: string };
}

export type EnquiryStatus = 'new' | 'in_review' | 'contacted' | 'qualified' | 'archived';

export interface EnquiryItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceInterest: string;
  budgetRange: string;
  message: string;
  sourcePage: string;
  status: EnquiryStatus;
  internalNotes: Array<{ note: string; authorName: string; createdAt: string }>;
  emailNotified: boolean;
  createdAt: string;
}

export interface SeoEntryItem {
  _id: string;
  pageKey: string;
  routePath: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  noIndex: boolean;
  structuredDataType: string;
}

export interface TestimonialItem {
  _id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  companyName: string;
  isVerifiedReal: boolean;
  status: 'draft' | 'published';
  order: number;
}

export interface MediaAssetItem {
  _id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  altText: string;
  category: string;
  createdAt: string;
}

export interface OverviewData {
  metrics: {
    totalEnquiries: number;
    newEnquiries: number;
    publishedProducts: number;
    totalProducts: number;
    publishedPlans: number;
    totalDemos: number;
    pendingDemos: number;
    totalOrders: number;
    activeSubscriptions: number;
    totalCustomers: number;
    publishedProjects: number;
    totalProjects: number;
    publishedBlogs: number;
    totalBlogs: number;
    publishedServices: number;
    newsletterSubscribers: number;
  };
  enquiryBreakdown: Array<{ status: string; count: number }>;
  recentEnquiries: EnquiryItem[];
  recentDemos: DemoRequestItem[];
  recentOrders: OrderItem[];
}

export interface LeadsAnalyticsData {
  totals: {
    totalLeads: number;
    totalEnquiries: number;
    totalDemos: number;
    pendingDemos: number;
    totalOrders: number;
    activeSubscriptions: number;
    totalCustomers: number;
    pipelineValue: number;
  };
  ordersByStatus: Array<{ status: string; count: number; value: number }>;
  demosByProduct: Array<{ product: string; count: number }>;
}
