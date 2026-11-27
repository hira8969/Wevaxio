import { getDatabaseStatus } from '../config/database.js';
import { cmsService } from '../services/cmsService.js';
import { commerceService } from '../services/commerceService.js';
import { engagementService } from '../services/engagementService.js';
import { seoOutputService } from '../services/seoOutputService.js';
import { BaseController } from './BaseController.js';
export class PublicController extends BaseController {
    async health(_req, res) {
        const db = getDatabaseStatus();
        this.ok(res, {
            status: db.readyState === 1 ? 'ok' : 'degraded',
            dbReadyState: db.readyState,
            dbMode: db.mode,
            timestamp: new Date().toISOString(),
        });
    }
    async getSiteSettings(_req, res) {
        const settings = await cmsService.getSiteSettings();
        this.ok(res, settings);
    }
    // Software Products & Pricing
    async listProducts(req, res) {
        const products = await commerceService.listProducts(true, {
            category: req.query.category,
            q: req.query.q,
        });
        this.ok(res, products);
    }
    async getProduct(req, res) {
        const product = await commerceService.getProductBySlug(String(req.params.slug), false);
        this.ok(res, product);
    }
    async listPricingPlans(req, res) {
        const plans = await commerceService.listPricingPlans(true, {
            tierType: req.query.tierType,
        });
        this.ok(res, plans);
    }
    async submitDemoRequest(req, res) {
        const demo = await commerceService.submitDemoRequest(req.body);
        this.created(res, {
            id: demo._id,
            status: demo.status,
            message: 'Your product demo request has been logged. A solutions specialist will coordinate your walkthrough shortly.',
        });
    }
    async submitOrder(req, res) {
        const order = await commerceService.submitPublicOrder(req.body);
        this.created(res, {
            id: order._id,
            orderNumber: order.orderNumber,
            status: order.orderStatus,
            message: `Plan reservation ${order.orderNumber} received. Our licensing desk will finalize onboarding with you.`,
        });
    }
    // Services
    async listServices(req, res) {
        const services = await cmsService.listServices(true, {
            category: req.query.category,
            q: req.query.q,
        });
        this.ok(res, services);
    }
    async getService(req, res) {
        const service = await cmsService.getServiceBySlug(String(req.params.slug), false);
        this.ok(res, service);
    }
    // Projects / Case Studies
    async listProjects(req, res) {
        const projects = await cmsService.listProjects(true, {
            category: req.query.category,
            q: req.query.q,
        });
        this.ok(res, projects);
    }
    async getProject(req, res) {
        const project = await cmsService.getProjectBySlug(String(req.params.slug), false);
        this.ok(res, project);
    }
    // Blog
    async listBlogPosts(req, res) {
        const posts = await cmsService.listBlogPosts(true, {
            category: req.query.category,
            q: req.query.q,
        });
        this.ok(res, posts);
    }
    async getBlogPost(req, res) {
        const post = await cmsService.getBlogPostBySlug(String(req.params.slug), false);
        this.ok(res, post);
    }
    async listTestimonials(_req, res) {
        const items = await cmsService.listTestimonials(true);
        this.ok(res, items);
    }
    async getSeoByPage(req, res) {
        const entry = await cmsService.getSeoByPageKey(String(req.params.pageKey));
        this.ok(res, entry);
    }
    async search(req, res) {
        const q = String(req.query.q || '');
        const results = await cmsService.globalSearch(q);
        this.ok(res, results);
    }
    async submitEnquiry(req, res) {
        const enquiry = await engagementService.submitEnquiry(req.body);
        this.created(res, {
            id: enquiry._id,
            status: enquiry.status,
            message: 'Your enquiry has been received. Our solutions team will respond shortly.',
        });
    }
    async subscribeNewsletter(req, res) {
        const result = await engagementService.subscribeNewsletter(req.body.email, req.body.source);
        this.created(res, {
            email: result.subscriber.email,
            alreadySubscribed: result.alreadySubscribed,
            message: result.alreadySubscribed
                ? 'This email is already subscribed to WEVAXIO updates.'
                : 'Subscribed to WEVAXIO product & technology updates.',
        });
    }
    async sitemapXml(_req, res) {
        const xml = await seoOutputService.generateSitemapXml();
        res.setHeader('Content-Type', 'application/xml');
        res.status(200).send(xml);
    }
    async robotsTxt(_req, res) {
        const txt = await seoOutputService.generateRobotsTxt();
        res.setHeader('Content-Type', 'text/plain');
        res.status(200).send(txt);
    }
}
export const publicController = new PublicController();
