import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { authController } from '../controllers/AuthController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requirePermission } from '../middleware/rbacMiddleware.js';
import { validateRequest } from '../middleware/validateMiddleware.js';
import { asyncHandler } from '../utils/appError.js';
import { changePasswordSchema, createUserSchema, idParamSchema, loginSchema, updateUserSchema, } from '../validators/schemas.js';
const router = Router();
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: { code: 'RATE_LIMITED', message: 'Too many login attempts. Please try again later.' },
    },
});
router.post('/login', authLimiter, validateRequest({ body: loginSchema }), asyncHandler((req, res) => authController.login(req, res)));
router.get('/me', requireAuth, asyncHandler((req, res) => authController.me(req, res)));
router.patch('/change-password', requireAuth, validateRequest({ body: changePasswordSchema }), asyncHandler((req, res) => authController.changePassword(req, res)));
router.get('/users', requireAuth, requirePermission('users:manage'), asyncHandler((req, res) => authController.listUsers(req, res)));
router.post('/users', requireAuth, requirePermission('users:manage'), validateRequest({ body: createUserSchema }), asyncHandler((req, res) => authController.createUser(req, res)));
router.patch('/users/:id', requireAuth, requirePermission('users:manage'), validateRequest({ params: idParamSchema, body: updateUserSchema }), asyncHandler((req, res) => authController.updateUser(req, res)));
export default router;
