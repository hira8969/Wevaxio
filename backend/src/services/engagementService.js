import { Customer } from '../models/Customer.js';
import { Enquiry } from '../models/Enquiry.js';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';
import { NotFoundError } from '../utils/appError.js';
import { emailService } from './emailService.js';
export class EngagementService {
    // Enquiries
    async submitEnquiry(payload) {
        const enquiry = await Enquiry.create(payload);
        await Customer.findOneAndUpdate({ email: payload.email.toLowerCase() }, {
            $setOnInsert: {
                name: payload.name,
                email: payload.email.toLowerCase(),
                phone: payload.phone || '',
                company: payload.company || '',
                accountStatus: 'lead',
            },
        }, { upsert: true, new: true });
        const sent = await emailService.sendNotification({
            subject: `[WEVAXIO Enquiry] ${payload.serviceInterest || 'General'} — ${payload.name}`,
            replyTo: payload.email,
            text: `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\nCompany: ${payload.company || 'N/A'}\nFocus: ${payload.serviceInterest}\nBudget: ${payload.budgetRange}\n\n${payload.message}`,
            html: `<h2>New WEVAXIO Software & Solutions Enquiry</h2>
        <p><strong>Name:</strong> ${payload.name}</p>
        <p><strong>Email:</strong> ${payload.email}</p>
        <p><strong>Phone:</strong> ${payload.phone || 'N/A'}</p>
        <p><strong>Company:</strong> ${payload.company || 'N/A'}</p>
        <p><strong>Focus:</strong> ${payload.serviceInterest}</p>
        <p><strong>Scope:</strong> ${payload.budgetRange}</p>
        <p><strong>Message:</strong><br/>${payload.message}</p>`,
        });
        if (sent) {
            enquiry.emailNotified = true;
            await enquiry.save();
        }
        return enquiry;
    }
    async listEnquiries(query) {
        const filter = {};
        if (query?.status && query.status !== 'all') {
            filter.status = query.status;
        }
        if (query?.q) {
            const regex = new RegExp(query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
            filter.$or = [
                { name: regex },
                { email: regex },
                { company: regex },
                { serviceInterest: regex },
                { message: regex },
            ];
        }
        return Enquiry.find(filter).sort({ createdAt: -1 });
    }
    async updateEnquiry(id, actorName, payload) {
        const enquiry = await Enquiry.findById(id);
        if (!enquiry)
            throw new NotFoundError('Enquiry not found');
        if (payload.status) {
            enquiry.status = payload.status;
        }
        if (payload.note) {
            enquiry.internalNotes.push({
                note: payload.note,
                authorName: actorName,
                createdAt: new Date(),
            });
        }
        await enquiry.save();
        return enquiry;
    }
    async deleteEnquiry(id) {
        const deleted = await Enquiry.findByIdAndDelete(id);
        if (!deleted)
            throw new NotFoundError('Enquiry not found');
        return { deleted: true, id };
    }
    // Newsletter
    async subscribeNewsletter(email, source = 'footer') {
        const normalized = email.toLowerCase().trim();
        const existing = await NewsletterSubscriber.findOne({ email: normalized });
        if (existing) {
            if (existing.status === 'unsubscribed') {
                existing.status = 'active';
                existing.source = source;
                await existing.save();
                return { subscriber: existing, alreadySubscribed: false };
            }
            return { subscriber: existing, alreadySubscribed: true };
        }
        const subscriber = await NewsletterSubscriber.create({
            email: normalized,
            source,
            status: 'active',
        });
        return { subscriber, alreadySubscribed: false };
    }
    async listNewsletterSubscribers() {
        return NewsletterSubscriber.find().sort({ createdAt: -1 });
    }
}
export const engagementService = new EngagementService();
