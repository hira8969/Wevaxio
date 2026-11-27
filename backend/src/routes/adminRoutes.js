import { Router } from 'express';
import { adminController } from '../controllers/AdminController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requirePermission } from '../middleware/rbacMiddleware.js';
import { mediaUpload } from '../middleware/uploadMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { asyncHandler } from '../utils/appError.js';
import { adminOrderUpdateSchema, blogUpsertSchema, createPublicOrderSchema, customerUpsertSchema, idParamSchema, pricingPlanUpsertSchema, projectUpsertSchema, seoUpsertSchema, serviceUpsertSchema, siteSettingsUpdateSchema, softwareProductUpsertSchema, testimonialUpsertSchema, updateDemoRequestSchema, updateEnquirySchema, } from '../validators/schemas.js';
const router = Router();
router.use(requireAuth);
// Overview & Leads/Sales Analytics
router.get('/overview', requirePermission('overview:read'), asyncHandler((req, res) => adminController.overview(req, res)));
router.get('/analytics', requirePermission('analytics:read'), asyncHandler((req, res) => adminController.analytics(req, res)));
// Website Settings
router.get('/settings', requirePermission('overview:read'), asyncHandler((req, res) => adminController.getSettings(req, res)));
router.put('/settings', requirePermission('website:write'), validateRequest({ body: siteSettingsUpdateSchema }), asyncHandler((req, res) => adminController.updateSettings(req, res)));
// Media Uploads
router.get('/media', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listMedia(req, res)));
router.post('/media', requirePermission('media:write'), mediaUpload.single('file'), asyncHandler((req, res) => adminController.uploadMedia(req, res)));
router.delete('/media/:id', requirePermission('media:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteMedia(req, res)));
// Software Products CMS
router.get('/products', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listProducts(req, res)));
router.post('/products', requirePermission('products:write'), validateRequest({ body: softwareProductUpsertSchema }), asyncHandler((req, res) => adminController.createProduct(req, res)));
router.put('/products/:id', requirePermission('products:write'), validateRequest({ params: idParamSchema, body: softwareProductUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateProduct(req, res)));
router.delete('/products/:id', requirePermission('products:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteProduct(req, res)));
// Product Pricing CMS
router.get('/pricing', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listPricingPlans(req, res)));
router.post('/pricing', requirePermission('pricing:write'), validateRequest({ body: pricingPlanUpsertSchema }), asyncHandler((req, res) => adminController.createPricingPlan(req, res)));
router.put('/pricing/:id', requirePermission('pricing:write'), validateRequest({ params: idParamSchema, body: pricingPlanUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updatePricingPlan(req, res)));
router.delete('/pricing/:id', requirePermission('pricing:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deletePricingPlan(req, res)));
// Demo Requests
router.get('/demos', requirePermission('demos:read'), asyncHandler((req, res) => adminController.listDemos(req, res)));
router.patch('/demos/:id', requirePermission('demos:write'), validateRequest({ params: idParamSchema, body: updateDemoRequestSchema }), asyncHandler((req, res) => adminController.updateDemo(req, res)));
router.delete('/demos/:id', requirePermission('demos:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteDemo(req, res)));
// Customers Management
router.get('/customers', requirePermission('customers:read'), asyncHandler((req, res) => adminController.listCustomers(req, res)));
router.post('/customers', requirePermission('customers:write'), validateRequest({ body: customerUpsertSchema }), asyncHandler((req, res) => adminController.createCustomer(req, res)));
router.put('/customers/:id', requirePermission('customers:write'), validateRequest({ params: idParamSchema, body: customerUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateCustomer(req, res)));
router.delete('/customers/:id', requirePermission('customers:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteCustomer(req, res)));
// Orders & Subscriptions Management
router.get('/orders', requirePermission('orders:read'), asyncHandler((req, res) => adminController.listOrders(req, res)));
router.post('/orders', requirePermission('orders:write'), validateRequest({ body: createPublicOrderSchema }), asyncHandler((req, res) => adminController.createOrder(req, res)));
router.patch('/orders/:id', requirePermission('orders:write'), validateRequest({ params: idParamSchema, body: adminOrderUpdateSchema }), asyncHandler((req, res) => adminController.updateOrder(req, res)));
router.delete('/orders/:id', requirePermission('orders:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteOrder(req, res)));
// Services CMS
router.get('/services', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listServices(req, res)));
router.post('/services', requirePermission('services:write'), validateRequest({ body: serviceUpsertSchema }), asyncHandler((req, res) => adminController.createService(req, res)));
router.put('/services/:id', requirePermission('services:write'), validateRequest({ params: idParamSchema, body: serviceUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateService(req, res)));
router.delete('/services/:id', requirePermission('services:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteService(req, res)));
// Projects / Portfolio CMS
router.get('/projects', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listProjects(req, res)));
router.post('/projects', requirePermission('projects:write'), validateRequest({ body: projectUpsertSchema }), asyncHandler((req, res) => adminController.createProject(req, res)));
router.put('/projects/:id', requirePermission('projects:write'), validateRequest({ params: idParamSchema, body: projectUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateProject(req, res)));
router.delete('/projects/:id', requirePermission('projects:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteProject(req, res)));
// Blog CMS
router.get('/blog', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listBlogPosts(req, res)));
router.post('/blog', requirePermission('blog:write'), validateRequest({ body: blogUpsertSchema }), asyncHandler((req, res) => adminController.createBlogPost(req, res)));
router.put('/blog/:id', requirePermission('blog:write'), validateRequest({ params: idParamSchema, body: blogUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateBlogPost(req, res)));
router.delete('/blog/:id', requirePermission('blog:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteBlogPost(req, res)));
// Enquiries Management
router.get('/enquiries', requirePermission('enquiries:read'), asyncHandler((req, res) => adminController.listEnquiries(req, res)));
router.patch('/enquiries/:id', requirePermission('enquiries:write'), validateRequest({ params: idParamSchema, body: updateEnquirySchema }), asyncHandler((req, res) => adminController.updateEnquiry(req, res)));
router.delete('/enquiries/:id', requirePermission('enquiries:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteEnquiry(req, res)));
// Testimonials CMS
router.get('/testimonials', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listTestimonials(req, res)));
router.post('/testimonials', requirePermission('testimonials:write'), validateRequest({ body: testimonialUpsertSchema }), asyncHandler((req, res) => adminController.createTestimonial(req, res)));
router.put('/testimonials/:id', requirePermission('testimonials:write'), validateRequest({ params: idParamSchema, body: testimonialUpsertSchema.partial() }), asyncHandler((req, res) => adminController.updateTestimonial(req, res)));
router.delete('/testimonials/:id', requirePermission('testimonials:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteTestimonial(req, res)));
// SEO Management
router.get('/seo', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listSeoEntries(req, res)));
router.put('/seo', requirePermission('seo:write'), validateRequest({ body: seoUpsertSchema }), asyncHandler((req, res) => adminController.upsertSeoEntry(req, res)));
router.delete('/seo/:id', requirePermission('seo:write'), validateRequest({ params: idParamSchema }), asyncHandler((req, res) => adminController.deleteSeoEntry(req, res)));
// Newsletter Subscribers
router.get('/newsletter', requirePermission('overview:read'), asyncHandler((req, res) => adminController.listNewsletterSubscribers(req, res)));
export default router;
