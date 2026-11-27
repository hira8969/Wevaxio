import mongoose, { Schema } from 'mongoose';
const softwareProductSchema = new Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
        type: String,
        required: true,
        enum: [
            'CRM Software',
            'ERP Software',
            'School Management Software',
            'E-Commerce Software',
            'Inventory Management Software',
            'Billing & Accounting Software',
            'HR Management Software',
            'AI-Powered Software',
            'Custom Business Software',
        ],
    },
    tagline: { type: String, default: '' },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    features: { type: [String], default: [] },
    modules: { type: [String], default: [] },
    industries: { type: [String], default: [] },
    deploymentOptions: {
        type: [String],
        default: ['Cloud SaaS', 'On-Premise License', 'Custom Hybrid'],
    },
    techStack: { type: [String], default: ['MongoDB', 'Express.js', 'React', 'Node.js'] },
    releaseStage: {
        type: String,
        enum: ['in_development', 'beta', 'waitlist', 'ready'],
        default: 'in_development',
    },
    releaseNotice: {
        type: String,
        default: 'In active engineering — not yet publicly launched. Request a private preview or early access.',
    },
    startingPriceLabel: { type: String, default: 'Early Access / Custom Quote' },
    thumbnailUrl: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    seo: {
        title: { type: String, default: '' },
        description: { type: String, default: '' },
        ogImage: { type: String, default: '' },
    },
}, { timestamps: true });
softwareProductSchema.index({ status: 1, category: 1, order: 1 });
export const SoftwareProduct = mongoose.model('SoftwareProduct', softwareProductSchema);
