import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { seedDatabaseIfNeeded } from './seedDatabase.js';
async function run() {
    await connectDatabase();
    await seedDatabaseIfNeeded();
    console.info('[Seed] Seed complete.');
    await disconnectDatabase();
}
run().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
