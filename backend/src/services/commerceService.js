import { Customer } from '../models/Customer.js';
import { DemoRequest } from '../models/DemoRequest.js';
import { Enquiry } from '../models/Enquiry.js';
import { Order } from '../models/Order.js';
import { PricingPlan } from '../models/PricingPlan.js';
import { SoftwareProduct } from '../models/SoftwareProduct.js';
import { NotFoundError } from '../utils/appError.js';
import { slugify } from '../utils/slugify.js';
import { emailService } from './emailService.js';
export class CommerceService {
    // Software Products
    async listProducts(onlyPublished, query) {
        const filter = {};
        if (onlyPublished)
            filter.status = 'published';
        if (query?.category && query.category !== 'All')
            filter.category = query.category;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [
                { name: regex },
                { category: regex },
                { shortDescription: regex },
                { features: regex },
            ];
        }
        return SoftwareProduct.find(filter).sort({ order: 1, createdAt: 1 });
    }
    async getProductBySlug(slug, includeDraft = false) {
        const filter = { slug: slug.toLowerCase() };
        if (!includeDraft)
            filter.status = 'published';
        const product = await SoftwareProduct.findOne(filter);
        if (!product)
            throw new NotFoundError('Software product not found');
        return product;
    }
    async createProduct(payload) {
        const name = String(payload.name || '');
        const slug = payload.slug ? slugify(String(payload.slug)) : slugify(name);
        return SoftwareProduct.create({ ...payload, slug });
    }
    async updateProduct(id, payload) {
        const updatePayload = { ...payload };
        if (typeof updatePayload.slug === 'string' && updatePayload.slug.trim()) {
            updatePayload.slug = slugify(updatePayload.slug);
        }
        const updated = await SoftwareProduct.findByIdAndUpdate(id, updatePayload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Software product not found');
        return updated;
    }
    async deleteProduct(id) {
        const deleted = await SoftwareProduct.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Software product not found');
        return { deleted: true, id };
    }
    // Pricing Plans
    async listPricingPlans(onlyPublished, query) {
        const filter = {};
        if (onlyPublished)
            filter.status = 'published';
        if (query?.tierType && query.tierType !== 'all')
            filter.tierType = query.tierType;
        return PricingPlan.find(filter).sort({ order: 1, createdAt: 1 });
    }
    async createPricingPlan(payload) {
        const name = String(payload.name || '');
        const slug = payload.slug ? slugify(String(payload.slug)) : slugify(name);
        return PricingPlan.create({ ...payload, slug });
    }
    async updatePricingPlan(id, payload) {
        const updatePayload = { ...payload };
        if (typeof updatePayload.slug === 'string' && updatePayload.slug.trim()) {
            updatePayload.slug = slugify(updatePayload.slug);
        }
        const updated = await PricingPlan.findByIdAndUpdate(id, updatePayload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Pricing plan not found');
        return updated;
    }
    async deletePricingPlan(id) {
        const deleted = await PricingPlan.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Pricing plan not found');
        return { deleted: true, id };
    }
    // Demo Requests
    async submitDemoRequest(payload) {
        const demo = await DemoRequest.create(payload);
        // Ensure a customer lead record exists
        await Customer.findOneAndUpdate({ email: payload.email.toLowerCase() }, {
            $setOnInsert: {
                name: payload.fullName,
                email: payload.email.toLowerCase(),
                phone: payload.phone || '',
                company: payload.company,
                accountStatus: 'lead',
                segment: 'smb',
            },
        }, { upsert: true, new: true });
        const sent = await emailService.sendNotification({
            subject: `[WEVAXIO Demo Request] ${payload.productInterest} — ${payload.company}`,
            replyTo: payload.email,
            text: `Contact: ${payload.fullName}\nEmail: ${payload.email}\nCompany: ${payload.company}\nProduct: ${payload.productInterest}\nDeployment: ${payload.deploymentPreference}\nTeam Size: ${payload.teamSize}\nPreferred Date: ${payload.preferredDate || 'Flexible'}\nNotes: ${payload.notes || ''}`,
            html: `<h2>New WEVAXIO Product Demo Request</h2>
        <p><strong>Name:</strong> ${payload.fullName}</p>
        <p><strong>Company:</strong> ${payload.company}</p>
        <p><strong>Email:</strong> ${payload.email}</p>
        <p><strong>Product Interest:</strong> ${payload.productInterest}</p>
        <p><strong>Deployment:</strong> ${payload.deploymentPreference}</p>
        <p><strong>Team Size:</strong> ${payload.teamSize}</p>
        <p><strong>Preferred Date:</strong> ${payload.preferredDate || 'Flexible'}</p>`,
        });
        if (sent) {
            demo.emailNotified = true;
            await demo.save();
        }
        return demo;
    }
    async listDemoRequests(query) {
        const filter = {};
        if (query?.status && query.status !== 'all')
            filter.status = query.status;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [{ fullName: regex }, { email: regex }, { company: regex }, { productInterest: regex }];
        }
        return DemoRequest.find(filter).sort({ createdAt: -1 });
    }
    async updateDemoRequest(id, payload) {
        const updated = await DemoRequest.findByIdAndUpdate(id, payload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Demo request not found');
        return updated;
    }
    async deleteDemoRequest(id) {
        const deleted = await DemoRequest.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Demo request not found');
        return { deleted: true, id };
    }
    // Customers
    async listCustomers(query) {
        const filter = {};
        if (query?.status && query.status !== 'all')
            filter.accountStatus = query.status;
        if (query?.segment && query.segment !== 'all')
            filter.segment = query.segment;
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [{ name: regex }, { email: regex }, { company: regex }, { industry: regex }];
        }
        return Customer.find(filter).sort({ createdAt: -1 });
    }
    async createCustomer(payload) {
        return Customer.create(payload);
    }
    async updateCustomer(id, payload) {
        const updated = await Customer.findByIdAndUpdate(id, payload, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Customer not found');
        return updated;
    }
    async deleteCustomer(id) {
        const deleted = await Customer.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Customer not found');
        return { deleted: true, id };
    }
    // Orders & Subscriptions
    async submitPublicOrder(payload) {
        const customer = await Customer.findOneAndUpdate({ email: payload.customerEmail.toLowerCase() }, {
            $setOnInsert: {
                name: payload.customerName,
                email: payload.customerEmail.toLowerCase(),
                phone: payload.phone || '',
                company: payload.company || '',
                accountStatus: 'lead',
            },
        }, { upsert: true, new: true });
        let resolvedAmount = payload.amount ?? 0;
        let resolvedCurrency = payload.currency || 'USD';
        if (payload.planId) {
            const plan = await PricingPlan.findById(payload.planId);
            if (plan) {
                resolvedAmount =
                    payload.billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
                resolvedCurrency = plan.currency;
            }
        }
        const orderNumber = `WVX-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
        const order = await Order.create({
            orderNumber,
            customerId: customer._id,
            customerName: payload.customerName,
            customerEmail: payload.customerEmail.toLowerCase(),
            company: payload.company || '',
            phone: payload.phone || '',
            planId: payload.planId,
            planName: payload.planName,
            productName: payload.productName,
            orderType: payload.orderType || 'saas_subscription',
            billingCycle: payload.billingCycle || 'monthly',
            amount: resolvedAmount,
            currency: resolvedCurrency,
            orderStatus: 'pending_review',
            subscriptionStatus: 'inactive',
            notes: payload.notes || '',
        });
        await emailService.sendNotification({
            subject: `[WEVAXIO Order/Plan Request] ${order.orderNumber} — ${payload.planName}`,
            replyTo: payload.customerEmail,
            text: `Order: ${order.orderNumber}\nCustomer: ${payload.customerName} (${payload.customerEmail})\nProduct: ${payload.productName}\nPlan: ${payload.planName}\nCycle: ${order.billingCycle}\nAmount: ${order.currency} ${order.amount}`,
            html: `<h2>New Order / Subscription Request (${order.orderNumber})</h2>
        <p><strong>Customer:</strong> ${payload.customerName} (${payload.customerEmail})</p>
        <p><strong>Product:</strong> ${payload.productName}</p>
        <p><strong>Plan:</strong> ${payload.planName}</p>
        <p><strong>Billing:</strong> ${order.billingCycle} (${order.currency} ${order.amount})</p>`,
        });
        return order;
    }
    async listOrders(query) {
        const filter = {};
        if (query?.orderStatus && query.orderStatus !== 'all') {
            filter.orderStatus = query.orderStatus;
        }
        if (query?.subscriptionStatus && query.subscriptionStatus !== 'all') {
            filter.subscriptionStatus = query.subscriptionStatus;
        }
        return Order.find(filter).sort({ createdAt: -1 });
    }
    async updateOrder(id, payload) {
        const updateData = { ...payload };
        if (payload.renewalDate) {
            updateData.renewalDate = new Date(payload.renewalDate);
        }
        const updated = await Order.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });
        if (!updated)
            throw new NotFoundError('Order not found');
        if (updated.customerId && payload.subscriptionStatus === 'active') {
            await Customer.findByIdAndUpdate(updated.customerId, {
                accountStatus: 'active',
            });
        }
        return updated;
    }
    async deleteOrder(id) {
        const deleted = await Order.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Order not found');
        return { deleted: true, id };
    }
    // Leads & Sales Analytics
    async getLeadsAndSalesAnalytics() {
        const [totalEnquiries, totalDemos, pendingDemos, totalOrders, activeSubscriptions, totalCustomers, ordersByStatus, demosByProduct, revenueAgg,] = await Promise.all([
            Enquiry.countDocuments(),
            DemoRequest.countDocuments(),
            DemoRequest.countDocuments({ status: 'pending' }),
            Order.countDocuments(),
            Order.countDocuments({ subscriptionStatus: 'active' }),
            Customer.countDocuments(),
            Order.aggregate([{ $group: { _id: '$orderStatus', count: { $sum: 1 }, value: { $sum: '$amount' } } }]),
            DemoRequest.aggregate([{ $group: { _id: '$productInterest', count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 6 }]),
            Order.aggregate([{ $match: { orderStatus: { $ne: 'cancelled' } } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
        ]);
        return {
            totals: {
                totalLeads: totalEnquiries + totalDemos,
                totalEnquiries,
                totalDemos,
                pendingDemos,
                totalOrders,
                activeSubscriptions,
                totalCustomers,
                pipelineValue: revenueAgg[0]?.total ?? 0,
            },
            ordersByStatus: ordersByStatus.map((o) => ({
                status: o._id,
                count: o.count,
                value: o.value,
            })),
            demosByProduct: demosByProduct.map((d) => ({
                product: d._id,
                count: d.count,
            })),
        };
    }
}
export const commerceService = new CommerceService();
