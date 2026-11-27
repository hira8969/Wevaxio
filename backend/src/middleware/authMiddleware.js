import jwt from 'jsonwebtoken';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { ROLE_PERMISSIONS, User } from '../models/User.js';
import { UnauthorizedError } from '../utils/appError.js';
export async function requireAuth(req, _res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedError('Missing or invalid authorization token');
        }
        const token = authHeader.slice(7).trim();
        const decoded = jwt.verify(token, unifiedConfig.auth.jwtSecret);
        const user = await User.findById(decoded.sub);
        if (!user || !user.isActive) {
            throw new UnauthorizedError('Account is inactive or no longer exists');
        }
        const permissions = user.permissions && user.permissions.length > 0
            ? user.permissions
            : ROLE_PERMISSIONS[user.role];
        req.user = {
            id: String(user._id),
            name: user.name,
            email: user.email,
            role: user.role,
            permissions,
        };
        next();
    }
    catch (err) {
        if (err instanceof UnauthorizedError) {
            next(err);
            return;
        }
        next(new UnauthorizedError('Invalid or expired session token'));
    }
}
