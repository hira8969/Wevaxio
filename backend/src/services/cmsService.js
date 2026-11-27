import fs from 'fs/promises';
import path from 'path';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { BlogPost } from '../models/BlogPost.js';
import { Customer } from '../models/Customer.js';
import { DemoRequest } from '../models/DemoRequest.js';
import { Enquiry } from '../models/Enquiry.js';
import { MediaAsset } from '../models/MediaAsset.js';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';
import { Order } from '../models/Order.js';
import { PricingPlan } from '../models/PricingPlan.js';
import { Project } from '../models/Project.js';
import { SeoEntry } from '../models/SeoEntry.js';
import { Service } from '../models/Service.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { SoftwareProduct } from '../models/SoftwareProduct.js';
import { Testimonial } from '../models/Testimonial.js';
import { NotFoundError } from '../utils/appError.js';
import { slugify } from '../utils/slugify.js';
export class CmsService {
    async getSiteSettings() {
        let settings = await SiteSettings.findOne({ key: 'default' });
        if (!settings) {
            settings = await SiteSettings.create({ key: 'default' });
        }
        return settings;
    }
    async updateSiteSettings(payload) {
        const settings = await SiteSettings.findOneAndUpdate({ key: 'default' }, { $set: payload }, { new: true, upsert: true, runValidators: true });
        return settings;
    }
    async getOverviewStats() {
        const [totalEnquiries, newEnquiries, publishedProducts, totalProducts, publishedPlans, totalDemos, pendingDemos, totalOrders, activeSubscriptions, totalCustomers, publishedProjects, totalProjects, publishedBlogs, totalBlogs, publishedServices, newsletterSubscribers, recentEnquiries, recentDemos, recentOrders, statusAggregation,] = await Promise.all([
            Enquiry.countDocuments(),
            Enquiry.countDocuments({ status: 'new' }),
            SoftwareProduct.countDocuments({ status: 'published' }),
            SoftwareProduct.countDocuments(),
            PricingPlan.countDocuments({ status: 'published' }),
            DemoRequest.countDocuments(),
            DemoRequest.countDocuments({ status: 'pending' }),
            Order.countDocuments(),
            Order.countDocuments({ subscriptionStatus: 'active' }),
            Customer.countDocuments(),
            Project.countDocuments({ status: 'published' }),
            Project.countDocuments(),
            BlogPost.countDocuments({ status: 'published' }),
            BlogPost.countDocuments(),
            Service.countDocuments({ status: 'published' }),
            NewsletterSubscriber.countDocuments({ status: 'active' }),
            Enquiry.find().sort({ createdAt: -1 }).limit(5),
            DemoRequest.find().sort({ createdAt: -1 }).limit(5),
            Order.find().sort({ createdAt: -1 }).limit(5),
            Enquiry.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
        ]);
        return {
            metrics: {
                totalEnquiries,
                newEnquiries,
                publishedProducts,
                totalProducts,
                publishedPlans,
                totalDemos,
                pendingDemos,
                totalOrders,
                activeSubscriptions,
                totalCustomers,
                publishedProjects,
                totalProjects,
                publishedBlogs,
                totalBlogs,
                publishedServices,
                newsletterSubscribers,
            },
            enquiryBreakdown: statusAggregation.map((item) => ({
                status: item._id,
                count: item.count,
            })),
            recentEnquiries,
            recentDemos,
            recentOrders,
        };
    }
    // Services
    async listServices(onlyPublished, query) {
        const filter = {};
        if (onlyPublished)
            filter.status = 'published';
        if (query?.category && query.category !== 'All')
            filter.category = query.category;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [{ title: regex }, { shortDescription: regex }, { techStack: regex }];
        }
        return Service.find(filter).sort({ order: 1, createdAt: 1 });
    }
    async getServiceBySlug(slug, includeDraft = false) {
        const filter = { slug: slug.toLowerCase() };
        if (!includeDraft)
            filter.status = 'published';
        const service = await Service.findOne(filter);
        if (!service)
            throw new NotFoundError('Service not found');
        return service;
    }
    async createService(payload) {
        const title = String(payload.title || '');
        const slug = payload.slug ? slugify(String(payload.slug)) : slugify(title);
        return Service.create({ ...payload, slug });
    }
    async updateService(id, payload) {
        const updatePayload = { ...payload };
        if (typeof updatePayload.slug === 'string' && updatePayload.slug.trim()) {
            updatePayload.slug = slugify(updatePayload.slug);
        }
        const updated = await Service.findByIdAndUpdate(id, updatePayload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Service not found');
        return updated;
    }
    async deleteService(id) {
        const deleted = await Service.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Service not found');
        return { deleted: true, id };
    }
    // Projects / Portfolio
    async listProjects(onlyPublished, query) {
        const filter = {};
        if (onlyPublished)
            filter.status = 'published';
        if (query?.category && query.category !== 'All')
            filter.category = query.category;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [{ title: regex }, { summary: regex }, { technologies: regex }];
        }
        return Project.find(filter).sort({ order: 1, createdAt: -1 });
    }
    async getProjectBySlug(slug, includeDraft = false) {
        const filter = { slug: slug.toLowerCase() };
        if (!includeDraft)
            filter.status = 'published';
        const project = await Project.findOne(filter);
        if (!project)
            throw new NotFoundError('Project not found');
        return project;
    }
    async createProject(payload) {
        const title = String(payload.title || '');
        const slug = payload.slug ? slugify(String(payload.slug)) : slugify(title);
        return Project.create({ ...payload, slug });
    }
    async updateProject(id, payload) {
        const updatePayload = { ...payload };
        if (typeof updatePayload.slug === 'string' && updatePayload.slug.trim()) {
            updatePayload.slug = slugify(updatePayload.slug);
        }
        const updated = await Project.findByIdAndUpdate(id, updatePayload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Project not found');
        return updated;
    }
    async deleteProject(id) {
        const deleted = await Project.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Project not found');
        return { deleted: true, id };
    }
    // Blog Posts
    async listBlogPosts(onlyPublished, query) {
        const filter = {};
        if (onlyPublished)
            filter.status = 'published';
        if (query?.category && query.category !== 'All')
            filter.category = query.category;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [{ title: regex }, { excerpt: regex }, { tags: regex }];
        }
        return BlogPost.find(filter).sort({ publishedAt: -1, createdAt: -1 });
    }
    async getBlogPostBySlug(slug, includeDraft = false) {
        const filter = { slug: slug.toLowerCase() };
        if (!includeDraft)
            filter.status = 'published';
        const post = await BlogPost.findOne(filter);
        if (!post)
            throw new NotFoundError('Article not found');
        return post;
    }
    async createBlogPost(payload) {
        const title = String(payload.title || '');
        const slug = payload.slug ? slugify(String(payload.slug)) : slugify(title);
        const publishedAt = payload.status === 'published' ? new Date() : undefined;
        return BlogPost.create({ ...payload, slug, publishedAt });
    }
    async updateBlogPost(id, payload) {
        const existing = await BlogPost.findById(id);
        if (!existing)
            throw new NotFoundError('Article not found');
        const updatePayload = { ...payload };
        if (typeof updatePayload.slug === 'string' && updatePayload.slug.trim()) {
            updatePayload.slug = slugify(updatePayload.slug);
        }
        if (updatePayload.status === 'published' && !existing.publishedAt) {
            updatePayload.publishedAt = new Date();
        }
        const updated = await BlogPost.findByIdAndUpdate(id, updatePayload, {
            new: true,
            runValidators: true,
        });
        return updated;
    }
    async deleteBlogPost(id) {
        const deleted = await BlogPost.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Article not found');
        return { deleted: true, id };
    }
    // Testimonials
    async listTestimonials(onlyPublicVerified) {
        const filter = onlyPublicVerified ? { status: 'published', isVerifiedReal: true } : {};
        return Testimonial.find(filter).sort({ order: 1, createdAt: -1 });
    }
    async createTestimonial(payload) {
        return Testimonial.create(payload);
    }
    async updateTestimonial(id, payload) {
        const updated = await Testimonial.findByIdAndUpdate(id, payload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Testimonial not found');
        return updated;
    }
    async deleteTestimonial(id) {
        const deleted = await Testimonial.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Testimonial not found');
        return { deleted: true, id };
    }
    // SEO Entries
    async listSeoEntries() {
        return SeoEntry.find().sort({ routePath: 1 });
    }
    async getSeoByPageKey(pageKey) {
        return SeoEntry.findOne({ pageKey: pageKey.toLowerCase() });
    }
    async upsertSeoEntry(payload) {
        const pageKey = String(payload.pageKey || '').toLowerCase();
        return SeoEntry.findOneAndUpdate({ pageKey }, { ...payload, pageKey }, { new: true, upsert: true, runValidators: true });
    }
    async deleteSeoEntry(id) {
        const deleted = await SeoEntry.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('SEO entry not found');
        return { deleted: true, id };
    }
    // Media Assets
    async listMediaAssets(category) {
        const filter = category && category !== 'all' ? { category } : {};
        return MediaAsset.find(filter).sort({ createdAt: -1 });
    }
    async registerMediaAsset(input) {
        return MediaAsset.create({
            filename: input.filename,
            originalName: input.originalName,
            mimeType: input.mimeType,
            size: input.size,
            url: `/uploads/media/${input.filename}`,
            altText: input.altText || input.originalName,
            category: input.category || 'general',
            uploadedBy: input.uploadedBy,
        });
    }
    async deleteMediaAsset(id) {
        const asset = await MediaAsset.findByIdAndDelete(id);
        if (!asset)
            throw new NotFoundError('Media asset not found');
        const safeFilename = path.basename(asset.filename);
        const fullPath = path.join(unifiedConfig.uploads.mediaDir, safeFilename);
        await fs.unlink(fullPath).catch(() => undefined);
        return { deleted: true, id };
    }
    // Global Public Search (Software Products, Services, Portfolio, Blog)
    async globalSearch(rawQuery) {
        const q = rawQuery.trim();
        if (!q) {
            return { products: [], services: [], projects: [], posts: [] };
        }
        const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        const [products, services, projects, posts] = await Promise.all([
            SoftwareProduct.find({
                status: 'published',
                $or: [{ name: regex }, { category: regex }, { shortDescription: regex }, { features: regex }],
            })
                .select('name slug category shortDescription releaseStage')
                .limit(6),
            Service.find({
                status: 'published',
                $or: [{ title: regex }, { shortDescription: regex }, { techStack: regex }],
            })
                .select('title slug shortDescription category')
                .limit(6),
            Project.find({
                status: 'published',
                $or: [{ title: regex }, { summary: regex }, { category: regex }, { technologies: regex }],
            })
                .select('title slug summary category isSample')
                .limit(6),
            BlogPost.find({
                status: 'published',
                $or: [{ title: regex }, { excerpt: regex }, { tags: regex }],
            })
                .select('title slug excerpt category')
                .limit(6),
        ]);
        return { products, services, projects, posts };
    }
}
export const cmsService = new CmsService();
