import mongoose, { Schema } from 'mongoose';
const enquirySchema = new Schema({
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true, maxlength: 40 },
    company: { type: String, default: '', trim: true, maxlength: 120 },
    serviceInterest: { type: String, default: 'General Inquiry', trim: true },
    budgetRange: { type: String, default: 'Undecided', trim: true },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    sourcePage: { type: String, default: '/contact' },
    status: {
        type: String,
        enum: ['new', 'in_review', 'contacted', 'qualified', 'archived'],
        default: 'new',
    },
    internalNotes: [
        {
            note: { type: String, required: true },
            authorName: { type: String, required: true },
            createdAt: { type: Date, default: Date.now },
        },
    ],
    emailNotified: { type: Boolean, default: false },
}, { timestamps: true });
enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ email: 1 });
export const Enquiry = mongoose.model('Enquiry', enquirySchema);
