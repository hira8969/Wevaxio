import type { ProductCategory } from '@/types/cms';

const PRODUCT_VISUAL_MAP: Record<ProductCategory, string> = {
  'CRM Software': '/prototypes/pulse-crm-preview.svg',
  'ERP Software': '/prototypes/wevaxio-erp-dashboard-hd.png',
  'School Management Software': '/prototypes/wevaxio-campus-suite.png',
  'E-Commerce Software': '/prototypes/wevaxio-commerce-os.jpg',
  'Inventory Management Software': '/prototypes/wevaxio-stockflow.jpg',
  'Billing & Accounting Software': '/prototypes/wevaxio-ledgerpro.jpg',
  'HR Management Software': '/prototypes/wevaxio-peoplehub.jpg',
  'AI-Powered Software': '/prototypes/wevaxio-neuralsuite.jpg',
  'Custom Business Software': '/prototypes/wevaxio-custom-forge.jpg',
};

/**
 * Returns the custom visual URL for a software product when no CMS thumbnailUrl is set.
 */
export function resolveProductVisualUrl(
  category: ProductCategory,
  thumbnailUrl?: string
): string | undefined {
  if (thumbnailUrl && thumbnailUrl.trim().length > 0) {
    return thumbnailUrl;
  }
  return PRODUCT_VISUAL_MAP[category];
}

