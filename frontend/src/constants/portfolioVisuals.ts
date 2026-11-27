const PROJECT_VISUAL_MAP: Record<string, string> = {
  'aetheris-neural-workspace': '/portfolio/aetheris-neural-workspace.jpg',
  'vektor-spatial-flagship': '/portfolio/vektor-saas-flagship.jpg',
  'nexusops-multi-tenant-platform': '/portfolio/nexusops-multi-tenant.jpg',
  'pulsegrid-mobile-companion': '/portfolio/pulsegrid-mobile-companion.jpg',
};

/**
 * Returns the custom visual URL for a portfolio project when no CMS thumbnailUrl is set.
 */
export function resolveProjectVisualUrl(slug?: string, thumbnailUrl?: string): string | undefined {
  if (thumbnailUrl && thumbnailUrl.trim().length > 0) {
    return thumbnailUrl;
  }
  if (!slug) return undefined;
  return PROJECT_VISUAL_MAP[slug];
}

