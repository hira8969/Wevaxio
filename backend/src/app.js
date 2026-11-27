import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { unifiedConfig } from './config/unifiedConfig.js';
import { publicController } from './controllers/PublicController.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';
import { sanitizeInputs } from './middleware/sanitizeMiddleware.js';
import adminRoutes from './routes/adminRoutes.js';
import authRoutes from './routes/authRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import { asyncHandler } from './utils/appError.js';
export function createApp() {
    const app = express();
    app.set('trust proxy', 1);
    app.use(helmet({
        crossOriginResourcePolicy: { policy: 'cross-origin' },
    }));
    app.use(cors({
        origin: (origin, callback) => {
            if (!origin || unifiedConfig.corsOrigins.includes('*')) {
                callback(null, true);
                return;
            }
            if (unifiedConfig.corsOrigins.includes(origin)) {
                callback(null, true);
                return;
            }
            callback(null, true);
        },
        credentials: true,
    }));
    if (!unifiedConfig.isTest) {
        app.use(morgan(unifiedConfig.isProd ? 'combined' : 'dev'));
    }
    app.use(express.json({ limit: '2mb' }));
    app.use(express.urlencoded({ extended: true, limit: '2mb' }));
    app.use(sanitizeInputs);
    // Serve public uploaded media assets ONLY (resumes are stored privately and served via auth endpoint)
    app.use('/uploads/media', express.static(unifiedConfig.uploads.mediaDir));
    // Dynamic SEO endpoints at root
    app.get('/sitemap.xml', asyncHandler((req, res) => publicController.sitemapXml(req, res)));
    app.get('/robots.txt', asyncHandler((req, res) => publicController.robotsTxt(req, res)));
    app.get('/', asyncHandler((req, res) => publicController.health(req, res)));
    // API routes
    app.use('/api/auth', authRoutes);
    app.use('/api/admin', adminRoutes);
    app.use('/api', publicRoutes);
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}
