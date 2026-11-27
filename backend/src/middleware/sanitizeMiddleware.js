function sanitizeValue(value) {
    if (Array.isArray(value)) {
        return value.map((item) => sanitizeValue(item));
    }
    if (value !== null && typeof value === 'object') {
        const clean = {};
        for (const [key, val] of Object.entries(value)) {
            // Prevent MongoDB operator injection ($gt, $where, etc.) and prototype pollution
            if (key.startsWith('$') || key.includes('.') || key === '__proto__' || key === 'constructor') {
                continue;
            }
            clean[key] = sanitizeValue(val);
        }
        return clean;
    }
    return value;
}
export function sanitizeInputs(req, _res, next) {
    if (req.body && typeof req.body === 'object') {
        req.body = sanitizeValue(req.body);
    }
    if (req.query && typeof req.query === 'object') {
        req.query = sanitizeValue(req.query);
    }
    if (req.params && typeof req.params === 'object') {
        req.params = sanitizeValue(req.params);
    }
    next();
}
