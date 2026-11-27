export class BaseController {
    ok(res, data, meta) {
        res.status(200).json({
            success: true,
            data,
            ...(meta ? { meta } : {}),
        });
    }
    created(res, data) {
        res.status(201).json({
            success: true,
            data,
        });
    }
}
