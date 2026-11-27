import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { seedDatabaseIfNeeded } from '../seeds/seedDatabase.js';

let mongoServer;
const app = createApp();
let adminToken = '';
let editorToken = '';
let createdProductId = '';
let createdPlanId = '';
let createdDemoId = '';
let createdOrderId = '';
let createdCustomerId = '';

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  await seedDatabaseIfNeeded();
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('WEVAXIO SaaS & Software Solutions MERN API', () => {
  it('serves the root health endpoint for hosting platform checks', async () => {
    const [getRes, headRes] = await Promise.all([
      request(app).get('/'),
      request(app).head('/'),
    ]);

    expect(getRes.status).toBe(200);
    expect(getRes.body.success).toBe(true);
    expect(getRes.body.data.status).toBe('ok');
    expect(headRes.status).toBe(200);
  });

  it('seeds all 9 software product categories honestly (never claiming unready launch) and removes recruitment routes', async () => {
    const [settingsRes, productsRes, pricingRes, servicesRes, projectsRes, careersRes] =
      await Promise.all([
        request(app).get('/api/site-settings'),
        request(app).get('/api/products'),
        request(app).get('/api/pricing'),
        request(app).get('/api/services'),
        request(app).get('/api/projects'),
        request(app).get('/api/careers'),
      ]);

    expect(settingsRes.status).toBe(200);
    expect(settingsRes.body.data.tagline).toBe('The Future Has a New Interface.');

    // All 9 categories present and none marked as falsely launched ('ready')
    expect(productsRes.status).toBe(200);
    expect(productsRes.body.data).toHaveLength(9);
    expect(productsRes.body.data.every((p) => p.releaseStage !== 'ready')).toBe(
      true
    );

    expect(pricingRes.status).toBe(200);
    expect(pricingRes.body.data.length).toBeGreaterThanOrEqual(4);
    createdPlanId = pricingRes.body.data[0]._id;

    expect(servicesRes.status).toBe(200);
    expect(servicesRes.body.data).toHaveLength(6);

    expect(projectsRes.status).toBe(200);
    expect(projectsRes.body.data.every((p) => p.isSample)).toBe(true);

    // Recruitment routes completely removed
    expect(careersRes.status).toBe(404);
  });

  it('serves updated sitemap.xml without /careers and including /products, /solutions, /industries, /pricing, /request-demo', async () => {
    const sitemapRes = await request(app).get('/sitemap.xml');
    expect(sitemapRes.status).toBe(200);
    expect(sitemapRes.text).toContain('/products/wevaxio-pulse-crm');
    expect(sitemapRes.text).toContain('/solutions');
    expect(sitemapRes.text).toContain('/industries');
    expect(sitemapRes.text).toContain('/pricing');
    expect(sitemapRes.text).toContain('/request-demo');
    expect(sitemapRes.text).not.toContain('/careers');
  });

  it('submits public demo request, pricing order/subscription request, and enquiry, automatically indexing customers', async () => {
    const demoRes = await request(app).post('/api/demos').send({
      fullName: 'Maya Lin',
      email: 'maya@northstar.io',
      phone: '+91 9876500000',
      company: 'Northstar Logistics',
      productInterest: 'WEVAXIO Pulse CRM',
      deploymentPreference: 'Cloud SaaS',
      teamSize: '25-50 users',
      preferredDate: '2026-12-02',
      notes: 'Interested in CRM + Inventory preview.',
    });
    expect(demoRes.status).toBe(201);
    createdDemoId = demoRes.body.data.id;

    const orderRes = await request(app).post('/api/orders').send({
      customerName: 'Maya Lin',
      customerEmail: 'maya@northstar.io',
      company: 'Northstar Logistics',
      planId: createdPlanId,
      planName: 'Startup SaaS Preview',
      productName: 'WEVAXIO Pulse CRM',
      orderType: 'saas_subscription',
      billingCycle: 'annual',
    });
    expect(orderRes.status).toBe(201);
    expect(orderRes.body.data.orderNumber).toContain('WVX-');
    createdOrderId = orderRes.body.data.id;

    const enquiryRes = await request(app).post('/api/enquiries').send({
      name: 'Rohan Das',
      email: 'rohan@retailco.in',
      serviceInterest: 'Custom Business Software',
      message: 'Need a custom warehouse & billing workflow tailored for regional stores.',
    });
    expect(enquiryRes.status).toBe(201);
  });

  it('authenticates super_admin, enforces RBAC for editor, and executes Product, Pricing, Demo, Order, Customer & Analytics CRUD', async () => {
    const loginRes = await request(app).post('/api/auth/login').send({
      email: unifiedConfig.adminSeed.email,
      password: unifiedConfig.adminSeed.password,
    });
    expect(loginRes.status).toBe(200);
    adminToken = loginRes.body.data.token;

    await request(app)
      .post('/api/auth/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'CMS Editor',
        email: 'editor@wevaxio.com',
        password: 'EditorPassword#2026',
        role: 'editor',
      })
      .expect(201);

    const editorLogin = await request(app).post('/api/auth/login').send({
      email: 'editor@wevaxio.com',
      password: 'EditorPassword#2026',
    });
    editorToken = editorLogin.body.data.token;

    // Editor cannot access orders, demos, customers, or analytics
    await request(app)
      .get('/api/admin/orders')
      .set('Authorization', `Bearer ${editorToken}`)
      .expect(403);
    await request(app)
      .get('/api/admin/demos')
      .set('Authorization', `Bearer ${editorToken}`)
      .expect(403);
    await request(app)
      .get('/api/admin/analytics')
      .set('Authorization', `Bearer ${editorToken}`)
      .expect(403);

    // Super admin Leads & Sales Analytics + Overview
    const [overviewRes, analyticsRes] = await Promise.all([
      request(app).get('/api/admin/overview').set('Authorization', `Bearer ${adminToken}`),
      request(app).get('/api/admin/analytics').set('Authorization', `Bearer ${adminToken}`),
    ]);
    expect(overviewRes.status).toBe(200);
    expect(overviewRes.body.data.metrics.publishedProducts).toBe(9);
    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.data.totals.totalDemos).toBeGreaterThanOrEqual(1);
    expect(analyticsRes.body.data.totals.totalOrders).toBeGreaterThanOrEqual(1);
    expect(analyticsRes.body.data.totals.totalCustomers).toBeGreaterThanOrEqual(2);

    // Product CRUD
    const prodCreate = await request(app)
      .post('/api/admin/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'WEVAXIO FleetIQ',
        category: 'ERP Software',
        shortDescription: 'Logistics & fleet maintenance operations suite.',
        fullDescription: 'Detailed logistics & fleet operations software built on MERN.',
        releaseStage: 'in_development',
      });
    expect(prodCreate.status).toBe(201);
    createdProductId = prodCreate.body.data._id;

    // Pricing Plan CRUD
    const planCreate = await request(app)
      .post('/api/admin/pricing')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'FleetIQ Team Tier',
        productName: 'WEVAXIO FleetIQ',
        monthlyPrice: 99,
        annualPrice: 79,
        description: 'Early-access fleet workspace subscription.',
        availabilityStatus: 'pre_order',
      });
    expect(planCreate.status).toBe(201);

    // Demo status update
    const demoPatch = await request(app)
      .patch(`/api/admin/demos/${createdDemoId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'scheduled', assignedOwner: 'Solutions Lead' });
    expect(demoPatch.status).toBe(200);
    expect(demoPatch.body.data.status).toBe('scheduled');

    // Order & Subscription update
    const orderPatch = await request(app)
      .patch(`/api/admin/orders/${createdOrderId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ orderStatus: 'approved', subscriptionStatus: 'active' });
    expect(orderPatch.status).toBe(200);
    expect(orderPatch.body.data.subscriptionStatus).toBe('active');

    // Customer CRUD
    const custCreate = await request(app)
      .post('/api/admin/customers')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Acme Industries',
        email: 'ops@acme.example.com',
        company: 'Acme Industries',
        segment: 'enterprise',
        accountStatus: 'active',
      });
    expect(custCreate.status).toBe(201);
    createdCustomerId = custCreate.body.data._id;

    // Global Search finds software product
    const searchRes = await request(app).get('/api/search?q=Pulse');
    expect(searchRes.status).toBe(200);
    expect(searchRes.body.data.products.length).toBeGreaterThanOrEqual(1);

    // Clean up created records
    await request(app)
      .delete(`/api/admin/products/${createdProductId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    await request(app)
      .delete(`/api/admin/pricing/${planCreate.body.data._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
    await request(app)
      .delete(`/api/admin/customers/${createdCustomerId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  });
});
