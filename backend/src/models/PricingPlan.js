import mongoose, { Schema } from 'mongoose';
const pricingPlanSchema = new Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    productId: { type: Schema.Types.ObjectId, ref: 'SoftwareProduct' },
    productName: { type: String, default: 'WEVAXIO Suite' },
    tierType: {
        type: String,
        enum: ['saas_subscription', 'software_license', 'custom_enterprise'],
        default: 'saas_subscription',
    },
    monthlyPrice: { type: Number, default: 0, min: 0 },
    annualPrice: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: 'USD', maxlength: 8 },
    billingCycleLabel: { type: String, default: 'per workspace / month' },
    description: { type: String, required: true },
    features: { type: [String], default: [] },
    availabilityStatus: {
        type: String,
        enum: ['pre_order', 'custom_quote', 'available'],
        default: 'pre_order',
    },
    highlighted: { type: Boolean, default: false },
    ctaLabel: { type: String, default: 'Reserve Early Access' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    order: { type: Number, default: 0 },
}, { timestamps: true });
pricingPlanSchema.index({ status: 1, order: 1 });
export const PricingPlan = mongoose.model('PricingPlan', pricingPlanSchema);
