import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { publicController } from '../controllers/PublicController.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { asyncHandler } from '../utils/appError.js';
import { createDemoRequestSchema, createEnquirySchema, createPublicOrderSchema, newsletterSubscribeSchema, pageKeyParamSchema, slugParamSchema, } from '../validators/schemas.js';
const router = Router();
const publicFormLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: { code: 'RATE_LIMITED', message: 'Too many submissions. Please wait a few minutes.' },
    },
});
router.get('/health', asyncHandler((req, res) => publicController.health(req, res)));
router.get('/site-settings', asyncHandler((req, res) => publicController.getSiteSettings(req, res)));
router.get('/products', asyncHandler((req, res) => publicController.listProducts(req, res)));
router.get('/products/:slug', validateRequest({ params: slugParamSchema }), asyncHandler((req, res) => publicController.getProduct(req, res)));
router.get('/pricing', asyncHandler((req, res) => publicController.listPricingPlans(req, res)));
router.post('/demos', publicFormLimiter, validateRequest({ body: createDemoRequestSchema }), asyncHandler((req, res) => publicController.submitDemoRequest(req, res)));
router.post('/orders', publicFormLimiter, validateRequest({ body: createPublicOrderSchema }), asyncHandler((req, res) => publicController.submitOrder(req, res)));
router.get('/services', asyncHandler((req, res) => publicController.listServices(req, res)));
router.get('/services/:slug', validateRequest({ params: slugParamSchema }), asyncHandler((req, res) => publicController.getService(req, res)));
router.get('/projects', asyncHandler((req, res) => publicController.listProjects(req, res)));
router.get('/projects/:slug', validateRequest({ params: slugParamSchema }), asyncHandler((req, res) => publicController.getProject(req, res)));
router.get('/blog', asyncHandler((req, res) => publicController.listBlogPosts(req, res)));
router.get('/blog/:slug', validateRequest({ params: slugParamSchema }), asyncHandler((req, res) => publicController.getBlogPost(req, res)));
router.get('/testimonials', asyncHandler((req, res) => publicController.listTestimonials(req, res)));
router.get('/seo/:pageKey', validateRequest({ params: pageKeyParamSchema }), asyncHandler((req, res) => publicController.getSeoByPage(req, res)));
router.get('/search', asyncHandler((req, res) => publicController.search(req, res)));
router.post('/enquiries', publicFormLimiter, validateRequest({ body: createEnquirySchema }), asyncHandler((req, res) => publicController.submitEnquiry(req, res)));
router.post('/newsletter', publicFormLimiter, validateRequest({ body: newsletterSubscribeSchema }), asyncHandler((req, res) => publicController.subscribeNewsletter(req, res)));
export default router;
