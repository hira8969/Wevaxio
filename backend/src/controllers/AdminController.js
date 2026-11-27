import { cmsService } from '../services/cmsService.js';
import { commerceService } from '../services/commerceService.js';
import { engagementService } from '../services/engagementService.js';
import { BadRequestError } from '../utils/appError.js';
import { BaseController } from './BaseController.js';
export class AdminController extends BaseController {
    async overview(_req, res) {
        const data = await cmsService.getOverviewStats();
        this.ok(res, data);
    }
    async analytics(_req, res) {
        const data = await commerceService.getLeadsAndSalesAnalytics();
        this.ok(res, data);
    }
    // Site Settings
    async getSettings(_req, res) {
        const settings = await cmsService.getSiteSettings();
        this.ok(res, settings);
    }
    async updateSettings(req, res) {
        const settings = await cmsService.updateSiteSettings(req.body);
        this.ok(res, settings);
    }
    // Media
    async listMedia(req, res) {
        const assets = await cmsService.listMediaAssets(req.query.category);
        this.ok(res, assets);
    }
    async uploadMedia(req, res) {
        if (!req.file) {
            throw new BadRequestError('Please attach an image file under the "file" field');
        }
        const asset = await cmsService.registerMediaAsset({
            filename: req.file.filename,
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            size: req.file.size,
            altText: typeof req.body.altText === 'string' ? req.body.altText : undefined,
            category: typeof req.body.category === 'string' ? req.body.category : 'general',
            uploadedBy: req.user?.id,
        });
        this.created(res, asset);
    }
    async deleteMedia(req, res) {
        const result = await cmsService.deleteMediaAsset(String(req.params.id));
        this.ok(res, result);
    }
    // Software Products
    async listProducts(_req, res) {
        const items = await commerceService.listProducts(false);
        this.ok(res, items);
    }
    async createProduct(req, res) {
        const created = await commerceService.createProduct(req.body);
        this.created(res, created);
    }
    async updateProduct(req, res) {
        const updated = await commerceService.updateProduct(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteProduct(req, res) {
        const deleted = await commerceService.deleteProduct(String(req.params.id));
        this.ok(res, deleted);
    }
    // Pricing Plans
    async listPricingPlans(_req, res) {
        const items = await commerceService.listPricingPlans(false);
        this.ok(res, items);
    }
    async createPricingPlan(req, res) {
        const created = await commerceService.createPricingPlan(req.body);
        this.created(res, created);
    }
    async updatePricingPlan(req, res) {
        const updated = await commerceService.updatePricingPlan(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deletePricingPlan(req, res) {
        const deleted = await commerceService.deletePricingPlan(String(req.params.id));
        this.ok(res, deleted);
    }
    // Demo Requests
    async listDemos(req, res) {
        const items = await commerceService.listDemoRequests({
            status: req.query.status,
            q: req.query.q,
        });
        this.ok(res, items);
    }
    async updateDemo(req, res) {
        const updated = await commerceService.updateDemoRequest(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteDemo(req, res) {
        const deleted = await commerceService.deleteDemoRequest(String(req.params.id));
        this.ok(res, deleted);
    }
    // Customers
    async listCustomers(req, res) {
        const items = await commerceService.listCustomers({
            status: req.query.status,
            segment: req.query.segment,
            q: req.query.q,
        });
        this.ok(res, items);
    }
    async createCustomer(req, res) {
        const created = await commerceService.createCustomer(req.body);
        this.created(res, created);
    }
    async updateCustomer(req, res) {
        const updated = await commerceService.updateCustomer(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteCustomer(req, res) {
        const deleted = await commerceService.deleteCustomer(String(req.params.id));
        this.ok(res, deleted);
    }
    // Orders & Subscriptions
    async listOrders(req, res) {
        const items = await commerceService.listOrders({
            orderStatus: req.query.orderStatus,
            subscriptionStatus: req.query.subscriptionStatus,
        });
        this.ok(res, items);
    }
    async createOrder(req, res) {
        const created = await commerceService.submitPublicOrder(req.body);
        this.created(res, created);
    }
    async updateOrder(req, res) {
        const updated = await commerceService.updateOrder(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteOrder(req, res) {
        const deleted = await commerceService.deleteOrder(String(req.params.id));
        this.ok(res, deleted);
    }
    // Services
    async listServices(_req, res) {
        const items = await cmsService.listServices(false);
        this.ok(res, items);
    }
    async createService(req, res) {
        const created = await cmsService.createService(req.body);
        this.created(res, created);
    }
    async updateService(req, res) {
        const updated = await cmsService.updateService(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteService(req, res) {
        const deleted = await cmsService.deleteService(String(req.params.id));
        this.ok(res, deleted);
    }
    // Projects
    async listProjects(_req, res) {
        const items = await cmsService.listProjects(false);
        this.ok(res, items);
    }
    async createProject(req, res) {
        const created = await cmsService.createProject(req.body);
        this.created(res, created);
    }
    async updateProject(req, res) {
        const updated = await cmsService.updateProject(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteProject(req, res) {
        const deleted = await cmsService.deleteProject(String(req.params.id));
        this.ok(res, deleted);
    }
    // Blog
    async listBlogPosts(_req, res) {
        const items = await cmsService.listBlogPosts(false);
        this.ok(res, items);
    }
    async createBlogPost(req, res) {
        const created = await cmsService.createBlogPost(req.body);
        this.created(res, created);
    }
    async updateBlogPost(req, res) {
        const updated = await cmsService.updateBlogPost(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteBlogPost(req, res) {
        const deleted = await cmsService.deleteBlogPost(String(req.params.id));
        this.ok(res, deleted);
    }
    // Enquiries Management
    async listEnquiries(req, res) {
        const items = await engagementService.listEnquiries({
            status: req.query.status,
            q: req.query.q,
        });
        this.ok(res, items);
    }
    async updateEnquiry(req, res) {
        const actorName = req.user?.name || 'Admin';
        const updated = await engagementService.updateEnquiry(String(req.params.id), actorName, req.body);
        this.ok(res, updated);
    }
    async deleteEnquiry(req, res) {
        const deleted = await engagementService.deleteEnquiry(String(req.params.id));
        this.ok(res, deleted);
    }
    // Testimonials
    async listTestimonials(_req, res) {
        const items = await cmsService.listTestimonials(false);
        this.ok(res, items);
    }
    async createTestimonial(req, res) {
        const created = await cmsService.createTestimonial(req.body);
        this.created(res, created);
    }
    async updateTestimonial(req, res) {
        const updated = await cmsService.updateTestimonial(String(req.params.id), req.body);
        this.ok(res, updated);
    }
    async deleteTestimonial(req, res) {
        const deleted = await cmsService.deleteTestimonial(String(req.params.id));
        this.ok(res, deleted);
    }
    // SEO
    async listSeoEntries(_req, res) {
        const items = await cmsService.listSeoEntries();
        this.ok(res, items);
    }
    async upsertSeoEntry(req, res) {
        const saved = await cmsService.upsertSeoEntry(req.body);
        this.ok(res, saved);
    }
    async deleteSeoEntry(req, res) {
        const deleted = await cmsService.deleteSeoEntry(String(req.params.id));
        this.ok(res, deleted);
    }
    // Newsletter subscribers
    async listNewsletterSubscribers(_req, res) {
        const subs = await engagementService.listNewsletterSubscribers();
        this.ok(res, subs);
    }
}
export const adminController = new AdminController();
