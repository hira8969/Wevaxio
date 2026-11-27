import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Blocks,
  Bot,
  Boxes,
  Building2,
  Cloud,
  Code2,
  Cpu,
  Factory,
  FolderKanban,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  LayoutDashboard,
  Mail,
  Megaphone,
  PenTool,
  Receipt,
  Repeat,
  ShoppingBag,
  Smartphone,
  Truck,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

export type MegaMenuKey = 'services' | 'industries' | 'products' | 'solutions';

export interface MegaMenuLinkItem {
  id: string;
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  comingSoon?: boolean;
}

export interface MegaMenuSidebarCta {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
}

export const SERVICES_MEGA_MENU: {
  items: MegaMenuLinkItem[];
  sidebar: MegaMenuSidebarCta;
} = {
  items: [
    {
      id: 'ai-transformation',
      title: 'AI Digital Transformation',
      description: 'Automation, agents, prediction.',
      to: '/services',
      icon: Bot,
    },
    {
      id: 'iot-hardware',
      title: 'IoT & Hardware',
      description: 'Connected devices and telemetry.',
      to: '/services',
      icon: Cpu,
    },
    {
      id: 'mobile-app-dev',
      title: 'Mobile App Development',
      description: 'iOS, Android and native performance.',
      to: '/services',
      icon: Smartphone,
    },
    {
      id: 'web-development',
      title: 'Web Development',
      description: 'Portals, platforms and commerce.',
      to: '/services',
      icon: Globe,
    },
    {
      id: 'cross-platform',
      title: 'Cross-Platform Apps',
      description: 'One codebase, multiple devices.',
      to: '/services',
      icon: Layers,
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      description: 'Research, systems and prototypes.',
      to: '/services',
      icon: PenTool,
    },
    {
      id: 'custom-software',
      title: 'Custom Software Development',
      description: 'Tailored business software solutions.',
      to: '/services',
      icon: Code2,
    },
    {
      id: 'cloud-digital',
      title: 'Cloud & Digital Solutions',
      description: 'Scalable cloud infrastructure.',
      to: '/services',
      icon: Cloud,
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      description: 'SEO, campaigns, and growth strategies.',
      to: '/services',
      icon: Megaphone,
    },
  ],
  sidebar: {
    eyebrow: 'NOT SURE YET?',
    heading: 'Scope it with an engineer.',
    description: 'A 45-minute call, no sales deck.',
    ctaLabel: 'BOOK A CALL',
    ctaTo: '/request-demo',
  },
};

export const INDUSTRIES_MEGA_MENU: {
  sidebar: MegaMenuSidebarCta;
  items: MegaMenuLinkItem[];
} = {
  sidebar: {
    eyebrow: 'INDUSTRIES',
    heading: 'Domain depth, not templates.',
    description:
      'Operational software engineered around sector-specific workflows, compliance, and real-world scale.',
    ctaLabel: 'Contact specialist',
    ctaTo: '/contact',
  },
  items: [
    {
      id: 'industrial-energy',
      title: 'Industrial & Energy',
      description: 'Plant telemetry, procurement, and ERP operations.',
      to: '/industries',
      icon: Factory,
    },
    {
      id: 'public-services',
      title: 'Public & Services',
      description: 'Citizen portals, case tracking, and service desks.',
      to: '/industries',
      icon: Building2,
    },
    {
      id: 'financial-services',
      title: 'Financial Services',
      description: 'Compliant ledgers, billing, and advisory pipelines.',
      to: '/industries',
      icon: Landmark,
    },
    {
      id: 'retail-consumer',
      title: 'Retail & Consumer',
      description: 'Omnichannel commerce, POS, and SKU inventory.',
      to: '/industries',
      icon: ShoppingBag,
    },
    {
      id: 'health-life-sciences',
      title: 'Health & Life Sciences',
      description: 'Clinic scheduling, patient records, and billing.',
      to: '/industries',
      icon: HeartPulse,
    },
    {
      id: 'technology-media',
      title: 'Technology & Media',
      description: 'Multi-tenant SaaS platforms and AI copilots.',
      to: '/industries',
      icon: Activity,
    },
    {
      id: 'education',
      title: 'Education',
      description: 'Campus ERP, admissions, fees, and faculty portals.',
      to: '/industries',
      icon: GraduationCap,
    },
    {
      id: 'logistics-transportation',
      title: 'Logistics & Transportation',
      description: 'Fleet dispatch, warehousing, and movement logs.',
      to: '/industries',
      icon: Truck,
    },
  ],
};

export const PRODUCTS_MEGA_MENU: {
  items: MegaMenuLinkItem[];
} = {
  items: [
    {
      id: 'hrms',
      title: 'HRMS',
      description: 'Attendance, leave, payroll and statutory compliance.',
      to: '/products',
      icon: Users,
    },
    {
      id: 'mails',
      title: 'Mails',
      description: 'Inbox, calendar and contacts in one workspace.',
      to: '/products',
      icon: Mail,
      comingSoon: true,
    },
    {
      id: 'crm',
      title: 'CRM',
      description: 'Leads, pipelines and customer conversations.',
      to: '/products',
      icon: LayoutDashboard,
    },
    {
      id: 'projects',
      title: 'Projects',
      description: 'Plan work, track delivery and project progress.',
      to: '/products',
      icon: FolderKanban,
      comingSoon: true,
    },
    {
      id: 'accounting',
      title: 'Accounting',
      description: 'Invoices, ledgers and GST filing.',
      to: '/products',
      icon: Receipt,
    },
    {
      id: 'inventory',
      title: 'Inventory',
      description: 'Stock, warehouses and movement tracking.',
      to: '/products',
      icon: Boxes,
    },
  ],
};

export const SOLUTIONS_MEGA_MENU: {
  items: MegaMenuLinkItem[];
} = {
  items: [
    {
      id: 'enterprise-software',
      title: 'Enterprise Software',
      description: 'Multi-branch governance, RBAC, and private cloud scale.',
      to: '/solutions',
      icon: Building2,
    },
    {
      id: 'business-automation',
      title: 'Business Automation',
      description: 'Streamlined approvals, billing, and AI-assisted workflows.',
      to: '/solutions',
      icon: Zap,
    },
    {
      id: 'digital-transformation',
      title: 'Digital Transformation',
      description: 'Modernizing legacy systems into unified cloud platforms.',
      to: '/solutions',
      icon: Repeat,
    },
    {
      id: 'custom-erp',
      title: 'Custom ERP Solutions',
      description: 'Tailored inventory, finance, and operations modules.',
      to: '/solutions',
      icon: Blocks,
    },
    {
      id: 'saas-development',
      title: 'SaaS Development',
      description: 'Multi-tenant subscription products engineered from zero to scale.',
      to: '/solutions',
      icon: Cloud,
    },
    {
      id: 'api-integrations',
      title: 'API Integrations',
      description: 'Reliable webhooks, payment gateways, and third-party sync.',
      to: '/solutions',
      icon: Workflow,
    },
  ],
};

export function getMegaMenuKeyForPath(path: string): MegaMenuKey | null {
  switch (path) {
    case '/services':
      return 'services';
    case '/industries':
      return 'industries';
    case '/products':
      return 'products';
    case '/solutions':
      return 'solutions';
    default:
      return null;
  }
}

export function getMegaMenuItemsForKey(key: MegaMenuKey): MegaMenuLinkItem[] {
  switch (key) {
    case 'services':
      return SERVICES_MEGA_MENU.items;
    case 'industries':
      return INDUSTRIES_MEGA_MENU.items;
    case 'products':
      return PRODUCTS_MEGA_MENU.items;
    case 'solutions':
      return SOLUTIONS_MEGA_MENU.items;
  }
}

