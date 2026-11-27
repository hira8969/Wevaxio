import { ForbiddenError, UnauthorizedError } from '../utils/appError.js';
export function requireRole(...allowedRoles) {
    return (req, _res, next) => {
        if (!req.user) {
            next(new UnauthorizedError());
            return;
        }
        if (!allowedRoles.includes(req.user.role)) {
            next(new ForbiddenError(`Role '${req.user.role}' is not permitted for this action`));
            return;
        }
        next();
    };
}
export function requirePermission(...required) {
    return (req, _res, next) => {
        if (!req.user) {
            next(new UnauthorizedError());
            return;
        }
        if (req.user.role === 'super_admin') {
            next();
            return;
        }
        const hasAll = required.every((perm) => req.user?.permissions.includes(perm));
        if (!hasAll) {
            next(new ForbiddenError(`Missing required permission: ${required.join(', ')}`));
            return;
        }
        next();
    };
}
