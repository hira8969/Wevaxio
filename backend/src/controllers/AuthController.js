import { authService } from '../services/authService.js';
import { UnauthorizedError } from '../utils/appError.js';
import { BaseController } from './BaseController.js';
export class AuthController extends BaseController {
    async login(req, res) {
        const result = await authService.login(req.body.email, req.body.password);
        this.ok(res, result);
    }
    async me(req, res) {
        if (!req.user)
            throw new UnauthorizedError();
        const profile = await authService.getProfile(req.user.id);
        this.ok(res, profile);
    }
    async changePassword(req, res) {
        if (!req.user)
            throw new UnauthorizedError();
        const result = await authService.changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
        this.ok(res, result);
    }
    async listUsers(_req, res) {
        const users = await authService.listUsers();
        this.ok(res, users);
    }
    async createUser(req, res) {
        const user = await authService.createUser(req.body);
        this.created(res, user);
    }
    async updateUser(req, res) {
        if (!req.user)
            throw new UnauthorizedError();
        const updated = await authService.updateUser(String(req.params.id), req.user.id, req.body);
        this.ok(res, updated);
    }
}
export const authController = new AuthController();
