import mongoose, { Schema } from 'mongoose';
const demoRequestSchema = new Schema({
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '', trim: true, maxlength: 40 },
    company: { type: String, required: true, trim: true, maxlength: 140 },
    productInterest: { type: String, required: true, trim: true },
    deploymentPreference: {
        type: String,
        enum: ['Cloud SaaS', 'On-Premise License', 'Custom Build'],
        default: 'Cloud SaaS',
    },
    teamSize: { type: String, default: '10–50 users' },
    preferredDate: { type: String, default: '' },
    notes: { type: String, default: '', maxlength: 3000 },
    status: {
        type: String,
        enum: ['pending', 'scheduled', 'completed', 'cancelled'],
        default: 'pending',
    },
    assignedOwner: { type: String, default: '' },
    internalNotes: { type: String, default: '' },
    emailNotified: { type: Boolean, default: false },
}, { timestamps: true });
demoRequestSchema.index({ status: 1, createdAt: -1 });
export const DemoRequest = mongoose.model('DemoRequest', demoRequestSchema);
