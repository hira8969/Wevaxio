import mongoose, { Schema } from 'mongoose';
const orderSchema = new Schema({
    orderNumber: { type: String, required: true, unique: true, trim: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
    customerName: { type: String, required: true, trim: true },
    customerEmail: { type: String, required: true, lowercase: true, trim: true },
    company: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    planId: { type: Schema.Types.ObjectId, ref: 'PricingPlan' },
    planName: { type: String, required: true },
    productName: { type: String, required: true },
    orderType: {
        type: String,
        enum: ['saas_subscription', 'software_license', 'custom_implementation'],
        default: 'saas_subscription',
    },
    billingCycle: {
        type: String,
        enum: ['monthly', 'annual', 'one_time'],
        default: 'monthly',
    },
    amount: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: 'USD' },
    orderStatus: {
        type: String,
        enum: ['pending_review', 'approved', 'fulfilled', 'cancelled'],
        default: 'pending_review',
    },
    subscriptionStatus: {
        type: String,
        enum: ['inactive', 'trialing', 'active', 'paused', 'cancelled'],
        default: 'inactive',
    },
    renewalDate: { type: Date },
    notes: { type: String, default: '' },
}, { timestamps: true });
orderSchema.index({ orderStatus: 1, subscriptionStatus: 1, createdAt: -1 });
export const Order = mongoose.model('Order', orderSchema);
