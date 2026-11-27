import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { unifiedConfig } from './config/unifiedConfig.js';
import { seedDatabaseIfNeeded } from './seeds/seedDatabase.js';
async function bootstrap() {
    const dbInfo = await connectDatabase();
    console.info(`[Database] Connected via ${dbInfo.mode}`);
    await seedDatabaseIfNeeded();
    console.info('[Seed] Initial WEVAXIO CMS collections verified');
    const app = createApp();
    const server = app.listen(unifiedConfig.port, () => {
        console.info(`[WEVAXIO API] Running in ${unifiedConfig.env} mode on http://localhost:${unifiedConfig.port}`);
    });
    const shutdown = async (signal) => {
        console.info(`[Server] Received ${signal}, shutting down cleanly...`);
        server.close(async () => {
            await disconnectDatabase();
            process.exit(0);
        });
    };
    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
}
bootstrap().catch((err) => {
    console.error('[Fatal] Server startup failed:', err);
    process.exit(1);
});
