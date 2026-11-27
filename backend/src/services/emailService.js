import nodemailer from 'nodemailer';
import { unifiedConfig } from '../config/unifiedConfig.js';
class EmailService {
    createTransporter() {
        if (!unifiedConfig.email.smtpHost || !unifiedConfig.email.smtpUser) {
            return null;
        }
        return nodemailer.createTransport({
            host: unifiedConfig.email.smtpHost,
            port: unifiedConfig.email.smtpPort,
            secure: unifiedConfig.email.smtpPort === 465,
            auth: {
                user: unifiedConfig.email.smtpUser,
                pass: unifiedConfig.email.smtpPass,
            },
        });
    }
    async sendNotification(payload) {
        const transporter = this.createTransporter();
        if (!transporter) {
            if (!unifiedConfig.isTest) {
                console.info(`[EmailService] SMTP not configured; notification queued locally: "${payload.subject}" -> ${unifiedConfig.email.notifyTo}`);
            }
            return false;
        }
        try {
            await transporter.sendMail({
                from: `"WEVAXIO Platform" <${unifiedConfig.email.smtpUser}>`,
                to: unifiedConfig.email.notifyTo,
                replyTo: payload.replyTo,
                subject: payload.subject,
                text: payload.text,
                html: payload.html,
            });
            return true;
        }
        catch (err) {
            console.error('[EmailService] Failed to dispatch notification email:', err);
            return false;
        }
    }
}
export const emailService = new EmailService();
