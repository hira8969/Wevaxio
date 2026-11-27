import mongoose, { Schema } from 'mongoose';
const mediaAssetSchema = new Schema({
    filename: { type: String, required: true, unique: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    altText: { type: String, default: '' },
    category: {
        type: String,
        enum: ['general', 'portfolio', 'blog', 'service', 'seo', 'website'],
        default: 'general',
    },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
mediaAssetSchema.index({ category: 1, createdAt: -1 });
export const MediaAsset = mongoose.model('MediaAsset', mediaAssetSchema);
