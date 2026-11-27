import { useEffect } from 'react';
import { api, resolveMediaUrl } from '@/lib/api';
import { useSite } from '@/context/SiteContext';
import type { SeoEntryItem } from '@/types/cms';

interface SeoHeadProps {
  pageKey?: string;
  title?: string;
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ pageKey, title, description, ogImage, noIndex }: SeoHeadProps) {
  const { settings } = useSite();

  useEffect(() => {
    let active = true;

    const applyMeta = (resolved: {
      title: string;
      description: string;
      ogImage?: string;
      noIndex?: boolean;
    }) => {
      if (!active) return;
      document.title = resolved.title;
      setMetaTag('name', 'description', resolved.description);
      setMetaTag('property', 'og:title', resolved.title);
      setMetaTag('property', 'og:description', resolved.description);
      if (resolved.ogImage) {
        setMetaTag('property', 'og:image', resolveMediaUrl(resolved.ogImage));
      }
      setMetaTag('name', 'twitter:title', resolved.title);
      setMetaTag('name', 'twitter:description', resolved.description);
      setMetaTag('name', 'robots', resolved.noIndex ? 'noindex,nofollow' : 'index,follow');
    };

    const baseTitle = title || settings.seoDefaults?.title || 'WEVAXIO — The Future Has a New Interface.';
    const baseDesc =
      description ||
      settings.seoDefaults?.description ||
      'WEVAXIO builds AI systems, custom software, interactive web platforms, and mobile apps.';
    const baseOg = ogImage || settings.seoDefaults?.ogImage || '/wevaxio-logo.png';

    applyMeta({ title: baseTitle, description: baseDesc, ogImage: baseOg, noIndex });

    if (pageKey && !title) {
      api
        .get<{ data: SeoEntryItem | null }>(`/seo/${pageKey}`)
        .then((res) => {
          const entry = res.data?.data;
          if (entry && active) {
            applyMeta({
              title: entry.title || baseTitle,
              description: entry.description || baseDesc,
              ogImage: entry.ogImage || baseOg,
              noIndex: entry.noIndex ?? noIndex,
            });
          }
        })
        .catch(() => undefined);
    }

    return () => {
      active = false;
    };
  }, [pageKey, title, description, ogImage, noIndex, settings]);

  return null;
}

