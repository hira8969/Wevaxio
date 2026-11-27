import mongoose from 'mongoose';
import { unifiedConfig } from './unifiedConfig.js';
let memoryServerInstance = null;
let activeMode = 'mongodb';
export async function connectDatabase() {
    if (mongoose.connection.readyState === 1) {
        return { uri: unifiedConfig.db.mongoUri, mode: activeMode };
    }
    mongoose.set('strictQuery', true);
    try {
        await mongoose.connect(unifiedConfig.db.mongoUri, {
            serverSelectionTimeoutMS: unifiedConfig.db.allowMemoryFallback ? 2500 : 10000,
        });
        activeMode = 'mongodb';
        return { uri: unifiedConfig.db.mongoUri, mode: activeMode };
    }
    catch (err) {
        if (!unifiedConfig.db.allowMemoryFallback) {
            throw err;
        }
        const { MongoMemoryServer } = await import('mongodb-memory-server');
        memoryServerInstance = await MongoMemoryServer.create({
            instance: { dbName: 'wevaxio' },
        });
        const uri = memoryServerInstance.getUri();
        await mongoose.connect(uri);
        activeMode = 'memory-server';
        return { uri, mode: activeMode };
    }
}
export async function disconnectDatabase() {
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
    if (memoryServerInstance) {
        await memoryServerInstance.stop();
        memoryServerInstance = null;
    }
}
export function getDatabaseStatus() {
    return {
        readyState: mongoose.connection.readyState,
        mode: activeMode,
    };
}
