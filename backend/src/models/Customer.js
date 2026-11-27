import mongoose, { Schema } from 'mongoose';
const customerSchema = new Schema({
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true },
    company: { type: String, default: '', trim: true },
    industry: { type: String, default: 'Technology', trim: true },
    country: { type: String, default: 'India', trim: true },
    segment: {
        type: String,
        enum: ['startup', 'smb', 'enterprise'],
        default: 'smb',
    },
    accountStatus: {
        type: String,
        enum: ['lead', 'trial', 'active', 'churned'],
        default: 'lead',
    },
    notes: { type: String, default: '' },
    totalSpent: { type: Number, default: 0, min: 0 },
}, { timestamps: true });
customerSchema.index({ accountStatus: 1, segment: 1, createdAt: -1 });
export const Customer = mongoose.model('Customer', customerSchema);
