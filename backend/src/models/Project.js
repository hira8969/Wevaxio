import mongoose, { Schema } from 'mongoose';
const projectSchema = new Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
    challenge: { type: String, default: '' },
    solution: { type: String, default: '' },
    architectureNotes: { type: String, default: '' },
    caseStudyBody: { type: String, default: '' },
    thumbnailUrl: { type: String, default: '' },
    galleryUrls: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    deliverables: { type: [String], default: [] },
    isSample: { type: Boolean, default: true },
    clientLabel: { type: String, default: 'Sample Concept' },
    year: { type: String, default: '2026' },
    liveUrl: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    seo: {
        title: { type: String, default: '' },
        description: { type: String, default: '' },
        ogImage: { type: String, default: '' },
    },
}, { timestamps: true });
projectSchema.index({ status: 1, category: 1, order: 1 });
export const Project = mongoose.model('Project', projectSchema);
