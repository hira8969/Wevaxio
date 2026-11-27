import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { SiteSettings } from '@/types/cms';

const FALLBACK_SETTINGS: SiteSettings = {
  siteName: 'WEVAXIO',
  tagline: 'The Future Has a New Interface.',
  heroEyebrow: 'Software Products, SaaS & Technology Solutions — Est. 2019',
  heroHeadline: 'The Future Has a New Interface.',
  heroIntro:
    'WEVAXIO builds, develops, licenses, and delivers scalable SaaS platforms, business software products, AI-powered enterprise tools, and custom digital solutions.',
  heroPrimaryCtaLabel: 'Explore Software Products',
  heroPrimaryCtaPath: '/products',
  heroSecondaryCtaLabel: 'Request a Demo',
  heroSecondaryCtaPath: '/request-demo',
  expertiseHeading: 'Software products and technology solutions engineered for modern operations.',
  expertiseSummary:
    'From ready-made business platforms and cloud SaaS subscriptions to custom enterprise engineering, licensing, and implementation support.',
  whyChooseHeading: 'Why Businesses Choose WEVAXIO Software & Solutions',
  whyChooseItems: [],
  visionTitle: 'Our Vision',
  visionText:
    'To define the next standard of business software where intelligent automation and expressive interfaces work effortlessly together.',
  missionTitle: 'Our Mission',
  missionText:
    'To empower startups and enterprises with dependable SaaS products, custom software platforms, and dedicated implementation support.',
  capabilities: [],
  contactHeading: 'Talk With Our Solutions & Licensing Team',
  contactSubheading:
    'Share your operational goals, product interest, or custom software brief. Our specialists respond within one business day.',
  phone: '+91 7065757279',
  whatsappNumber: '917065757279',
  email: 'hello@wevaxio.com',
  address: 'Plot No. A/69, Kharavela Nagar, Unit 3, Bhubaneswar, Odisha 751001, India',
  officeHours: 'Mon – Sat · 10:00 – 18:30 IST',
  navLinks: [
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
  footerDescription:
    'WEVAXIO is a software products, SaaS, and technology solutions company building CRM, ERP, AI, commerce, billing, and custom enterprise platforms since 2019.',
  footerColumns: [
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
  socialLinks: [],
  copyrightText: '© 2026 WEVAXIO. All rights reserved.',
  heroMediaUrl: '',
  aboutMediaUrl: '',
  seoDefaults: {
    title: 'WEVAXIO — Software Products, SaaS & Technology Solutions',
    description:
      'WEVAXIO builds and provides CRM, ERP, School Management, E-Commerce, Inventory, Billing, HR, AI-Powered, and Custom Business Software.',
    ogImage: '/wevaxio-logo.png',
    siteUrl: 'https://wevaxio.com',
    robotsAllowAll: true,
    robotsCustomRules: '',
  },
};

interface SiteContextValue {
  settings: SiteSettings;
  loaded: boolean;
  refreshSettings: () => Promise<void>;
  getWhatsAppUrl: (message?: string) => string;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(FALLBACK_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await api.get<{ data: SiteSettings }>('/site-settings');
      if (res.data?.data) {
        setSettings(res.data.data);
      }
    } catch {
      // Keep fallback settings if backend is temporarily unreachable
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshSettings();
  }, [refreshSettings]);

  const getWhatsAppUrl = (message?: string) => {
    const cleanPhone = (settings.whatsappNumber || '917065757279').replace(/\D/g, '');
    const text = message || 'Hello WEVAXIO, I would like to discuss software products or solutions.';
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <SiteContext.Provider value={{ settings, loaded, refreshSettings, getWhatsAppUrl }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
