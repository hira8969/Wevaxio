import mongoose, { Schema } from 'mongoose';
const testimonialSchema = new Schema({
    quote: { type: String, required: true, trim: true, maxlength: 1000 },
    authorName: { type: String, required: true, trim: true },
    authorTitle: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    isVerifiedReal: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    order: { type: Number, default: 0 },
}, { timestamps: true });
testimonialSchema.index({ status: 1, isVerifiedReal: 1, order: 1 });
export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
