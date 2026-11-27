import mongoose, { Schema } from 'mongoose';
const serviceSchema = new Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    tagline: { type: String, default: '' },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    category: { type: String, default: 'Engineering' },
    iconName: { type: String, default: 'Cpu' },
    accentColor: { type: String, default: '#2563EB' },
    layoutVariant: {
        type: String,
        enum: [
            'neural-grid',
            'modular-matrix',
            'spatial-web',
            'kinetic-mobile',
            'editorial-ux',
            'cloud-mesh',
            'digital-marketing',
        ],
        default: 'modular-matrix',
    },
    benefits: [
        {
            title: { type: String, required: true },
            description: { type: String, required: true },
        },
    ],
    deliverables: { type: [String], default: [] },
    processSteps: [
        {
            stepNumber: { type: String, required: true },
            title: { type: String, required: true },
            description: { type: String, required: true },
        },
    ],
    techStack: { type: [String], default: [] },
    heroImage: { type: String, default: '' },
    seo: {
        title: { type: String, default: '' },
        description: { type: String, default: '' },
        ogImage: { type: String, default: '' },
    },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
}, { timestamps: true });
serviceSchema.index({ status: 1, order: 1 });
export const Service = mongoose.model('Service', serviceSchema);
