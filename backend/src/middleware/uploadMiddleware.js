import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { BadRequestError } from '../utils/appError.js';
function ensureUploadDirs() {
    fs.mkdirSync(unifiedConfig.uploads.mediaDir, { recursive: true });
}
ensureUploadDirs();
const IMAGE_MIME_ALLOWLIST = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
    'image/svg+xml',
]);
const IMAGE_EXT_ALLOWLIST = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg']);
export const mediaUpload = multer({
    storage: multer.diskStorage({
        destination: (_req, _file, cb) => {
            ensureUploadDirs();
            cb(null, unifiedConfig.uploads.mediaDir);
        },
        filename: (_req, file, cb) => {
            const ext = path.extname(file.originalname).toLowerCase();
            cb(null, `${uuidv4()}${ext}`);
        },
    }),
    limits: { fileSize: unifiedConfig.uploads.maxSizeBytes },
    fileFilter: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (!IMAGE_MIME_ALLOWLIST.has(file.mimetype) || !IMAGE_EXT_ALLOWLIST.has(ext)) {
            cb(new BadRequestError('Only PNG, JPG, WEBP, GIF, AVIF, and SVG image files are permitted'));
            return;
        }
        cb(null, true);
    },
});
