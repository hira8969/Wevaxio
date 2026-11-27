import { unifiedConfig } from '../config/unifiedConfig.js';
import { BlogPost } from '../models/BlogPost.js';
import { Project } from '../models/Project.js';
import { SeoEntry } from '../models/SeoEntry.js';
import { Service } from '../models/Service.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { SoftwareProduct } from '../models/SoftwareProduct.js';
export class SeoOutputService {
    async generateSitemapXml() {
        const [settings, seoEntries, products, services, projects, posts] = await Promise.all([
            SiteSettings.findOne({ key: 'default' }),
            SeoEntry.find({ noIndex: false }),
            SoftwareProduct.find({ status: 'published' }).select('slug updatedAt'),
            Service.find({ status: 'published' }).select('slug updatedAt'),
            Project.find({ status: 'published' }).select('slug updatedAt'),
            BlogPost.find({ status: 'published' }).select('slug updatedAt'),
        ]);
        const baseUrl = (settings?.seoDefaults?.siteUrl || unifiedConfig.siteUrl).replace(/\/+$/, '');
        const urls = new Map();
        const staticRoutes = [
            '/',
            '/products',
            '/prototypes',
            '/technologies',
            '/solutions',
            '/services',
            '/industries',
            '/pricing',
            '/portfolio',
            '/about',
            '/blog',
            '/contact',
            '/request-demo',
            '/privacy',
            '/terms',
        ];
        const nowIso = new Date().toISOString();
        for (const route of staticRoutes) {
            urls.set(`${baseUrl}${route}`, nowIso);
        }
        for (const entry of seoEntries) {
            if (entry.routePath === '/careers')
                continue;
            const normalized = entry.routePath.startsWith('/') ? entry.routePath : `/${entry.routePath}`;
            urls.set(`${baseUrl}${normalized}`, entry.updatedAt?.toISOString() || nowIso);
        }
        for (const prod of products) {
            urls.set(`${baseUrl}/products/${prod.slug}`, prod.updatedAt?.toISOString() || nowIso);
        }
        for (const s of services) {
            urls.set(`${baseUrl}/services/${s.slug}`, s.updatedAt?.toISOString() || nowIso);
        }
        for (const p of projects) {
            urls.set(`${baseUrl}/projects/${p.slug}`, p.updatedAt?.toISOString() || nowIso);
        }
        for (const b of posts) {
            urls.set(`${baseUrl}/blog/${b.slug}`, b.updatedAt?.toISOString() || nowIso);
        }
        const urlBlocks = Array.from(urls.entries())
            .map(([loc, lastmod]) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`)
            .join('\n');
        return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks}
</urlset>`;
    }
    async generateRobotsTxt() {
        const settings = await SiteSettings.findOne({ key: 'default' });
        const baseUrl = (settings?.seoDefaults?.siteUrl || unifiedConfig.siteUrl).replace(/\/+$/, '');
        const allowAll = settings?.seoDefaults?.robotsAllowAll ?? true;
        const customRules = settings?.seoDefaults?.robotsCustomRules?.trim();
        const lines = [
            'User-agent: *',
            allowAll ? 'Allow: /' : 'Disallow: /',
            'Disallow: /admin',
            'Disallow: /api/admin',
        ];
        if (customRules) {
            lines.push(customRules);
        }
        lines.push(`Sitemap: ${baseUrl}/sitemap.xml`);
        return lines.join('\n');
    }
}
export const seoOutputService = new SeoOutputService();
