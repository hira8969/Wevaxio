import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(5000),
    MONGO_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/wevaxio'),
    MONGO_MEMORY_FALLBACK: z
        .string()
        .optional()
        .transform((v) => v === 'true'),
    JWT_SECRET: z
        .string()
        .min(24, 'JWT_SECRET must be at least 24 characters')
        .default('wevaxio_dev_super_secret_change_in_production_2026_x9k2m'),
    JWT_EXPIRES_IN: z.string().default('7d'),
    CORS_ORIGIN: z.string().default('https://wevaxio.com,https://www.wevaxio.com,https://wevaxio.vercel.app,http://localhost:5173,http://localhost:3000'),
    SITE_URL: z.string().url().default('https://wevaxio.com'),
    ADMIN_EMAIL: z.string().email().default('admin@wevaxio.com'),
    ADMIN_PASSWORD: z.string().min(8).default('WevaxioAdmin#2026'),
    ADMIN_NAME: z.string().min(2).default('WEVAXIO Principal Admin'),
    UPLOAD_MAX_SIZE_MB: z.coerce.number().positive().max(25).default(5),
    NOTIFY_EMAIL: z.string().email().default('hello@wevaxio.com'),
    SMTP_HOST: z.string().optional().default(''),
    SMTP_PORT: z.coerce.number().int().positive().default(587),
    SMTP_USER: z.string().optional().default(''),
    SMTP_PASS: z.string().optional().default(''),
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
    console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
    process.exit(1);
}
const data = parsed.data;
export const unifiedConfig = {
    env: data.NODE_ENV,
    isProd: data.NODE_ENV === 'production',
    isTest: data.NODE_ENV === 'test',
    port: data.PORT,
    db: {
        mongoUri: data.MONGO_URI,
        allowMemoryFallback: data.MONGO_MEMORY_FALLBACK && data.NODE_ENV !== 'production',
    },
    auth: {
        jwtSecret: data.JWT_SECRET,
        jwtExpiresIn: data.JWT_EXPIRES_IN,
    },
    corsOrigins: data.CORS_ORIGIN.split(',')
        .map((o) => o.trim())
        .filter(Boolean),
    siteUrl: data.SITE_URL.replace(/\/+$/, ''),
    adminSeed: {
        email: data.ADMIN_EMAIL,
        password: data.ADMIN_PASSWORD,
        name: data.ADMIN_NAME,
    },
    uploads: {
        maxSizeBytes: data.UPLOAD_MAX_SIZE_MB * 1024 * 1024,
        rootDir: path.resolve(__dirname, '../../uploads'),
        mediaDir: path.resolve(__dirname, '../../uploads/media'),
    },
    email: {
        notifyTo: data.NOTIFY_EMAIL,
        smtpHost: data.SMTP_HOST,
        smtpPort: data.SMTP_PORT,
        smtpUser: data.SMTP_USER,
        smtpPass: data.SMTP_PASS,
    },
};
