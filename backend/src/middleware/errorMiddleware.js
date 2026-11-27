import mongoose from 'mongoose';
import multer from 'multer';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { AppError } from '../utils/appError.js';
export function notFoundHandler(req, res) {
    res.status(404).json({
        success: false,
        error: {
            code: 'ROUTE_NOT_FOUND',
            message: `Endpoint ${req.method} ${req.originalUrl} not found`,
        },
    });
}
export function errorHandler(err, _req, res, _next) {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            error: {
                code: err.code,
                message: err.message,
                details: err.details,
            },
        });
        return;
    }
    if (err instanceof multer.MulterError) {
        const message = err.code === 'LIMIT_FILE_SIZE'
            ? `File exceeds maximum allowed size (${Math.round(unifiedConfig.uploads.maxSizeBytes / (1024 * 1024))}MB)`
            : err.message;
        res.status(400).json({
            success: false,
            error: {
                code: 'UPLOAD_ERROR',
                message,
            },
        });
        return;
    }
    if (err instanceof mongoose.Error.ValidationError) {
        const details = Object.values(err.errors).map((e) => ({
            field: e.path,
            message: e.message,
        }));
        res.status(400).json({
            success: false,
            error: {
                code: 'DATABASE_VALIDATION_ERROR',
                message: 'Database validation failed',
                details,
            },
        });
        return;
    }
    if (err instanceof mongoose.Error.CastError) {
        res.status(400).json({
            success: false,
            error: {
                code: 'INVALID_IDENTIFIER',
                message: `Invalid identifier for field '${err.path}'`,
            },
        });
        return;
    }
    if (typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === 11000) {
        res.status(409).json({
            success: false,
            error: {
                code: 'DUPLICATE_KEY',
                message: 'A record with that unique value already exists',
            },
        });
        return;
    }
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    if (!unifiedConfig.isTest) {
        console.error('[UnhandledError]', err);
    }
    res.status(500).json({
        success: false,
        error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: unifiedConfig.isProd ? 'Internal server error' : message,
        },
    });
}
