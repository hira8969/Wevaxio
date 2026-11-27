import { ZodError } from 'zod';
import { BadRequestError } from '../utils/appError.js';
export function validateRequest(schemas) {
    return (req, _res, next) => {
        try {
            if (schemas.body) {
                req.body = schemas.body.parse(req.body);
            }
            if (schemas.query) {
                req.query = schemas.query.parse(req.query);
            }
            if (schemas.params) {
                req.params = schemas.params.parse(req.params);
            }
            next();
        }
        catch (err) {
            if (err instanceof ZodError) {
                const formatted = err.errors.map((e) => ({
                    field: e.path.join('.') || 'root',
                    message: e.message,
                }));
                next(new BadRequestError('Validation failed', formatted));
                return;
            }
            next(err);
        }
    };
}
