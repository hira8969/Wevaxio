import mongoose, { Schema } from 'mongoose';
const seoEntrySchema = new Schema({
    pageKey: { type: String, required: true, unique: true, lowercase: true, trim: true },
    routePath: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    keywords: { type: [String], default: [] },
    ogImage: { type: String, default: '/wevaxio-logo.png' },
    noIndex: { type: Boolean, default: false },
    structuredDataType: { type: String, default: 'WebPage' },
}, { timestamps: true });
export const SeoEntry = mongoose.model('SeoEntry', seoEntrySchema);
