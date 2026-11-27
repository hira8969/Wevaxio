import mongoose, { Schema } from 'mongoose';
const blogPostSchema = new Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: '' },
    category: { type: String, default: 'Engineering' },
    tags: { type: [String], default: [] },
    authorName: { type: String, default: 'WEVAXIO Editorial' },
    authorRole: { type: String, default: 'Systems & Product Team' },
    readTimeMinutes: { type: Number, default: 5, min: 1 },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    publishedAt: { type: Date },
    seo: {
        title: { type: String, default: '' },
        description: { type: String, default: '' },
        ogImage: { type: String, default: '' },
    },
}, { timestamps: true });
blogPostSchema.index({ status: 1, category: 1, publishedAt: -1 });
export const BlogPost = mongoose.model('BlogPost', blogPostSchema);
