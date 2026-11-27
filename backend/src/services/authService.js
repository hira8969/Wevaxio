import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { unifiedConfig } from '../config/unifiedConfig.js';
import { ROLE_PERMISSIONS, User } from '../models/User.js';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError, UnauthorizedError, } from '../utils/appError.js';
export class AuthService {
    signToken(user) {
        return jwt.sign({
            sub: String(user._id),
            role: user.role,
            email: user.email,
        }, unifiedConfig.auth.jwtSecret, { expiresIn: unifiedConfig.auth.jwtExpiresIn });
    }
    sanitizeUser(user) {
        return {
            id: String(user._id),
            name: user.name,
            email: user.email,
            role: user.role,
            permissions: user.permissions && user.permissions.length > 0
                ? user.permissions
                : ROLE_PERMISSIONS[user.role],
            isActive: user.isActive,
            lastLoginAt: user.lastLoginAt,
            createdAt: user.createdAt,
        };
    }
    async login(email, password) {
        const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
        if (!user) {
            throw new UnauthorizedError('Invalid email or password');
        }
        if (!user.isActive) {
            throw new ForbiddenError('This administrator account is currently disabled');
        }
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            throw new UnauthorizedError('Invalid email or password');
        }
        user.lastLoginAt = new Date();
        await user.save();
        const token = this.signToken(user);
        return {
            token,
            user: this.sanitizeUser(user),
        };
    }
    async getProfile(userId) {
        const user = await User.findById(userId);
        if (!user) {
            throw new NotFoundError('User account not found');
        }
        return this.sanitizeUser(user);
    }
    async changePassword(userId, currentPassword, newPassword) {
        const user = await User.findById(userId).select('+passwordHash');
        if (!user) {
            throw new NotFoundError('User account not found');
        }
        const matches = await bcrypt.compare(currentPassword, user.passwordHash);
        if (!matches) {
            throw new BadRequestError('Current password is incorrect');
        }
        user.passwordHash = await bcrypt.hash(newPassword, 12);
        await user.save();
        return { updated: true };
    }
    async listUsers() {
        const users = await User.find().sort({ createdAt: -1 });
        return users.map((u) => this.sanitizeUser(u));
    }
    async createUser(input) {
        const existing = await User.findOne({ email: input.email.toLowerCase() });
        if (existing) {
            throw new ConflictError('An account with this email already exists');
        }
        const passwordHash = await bcrypt.hash(input.password, 12);
        const user = await User.create({
            name: input.name,
            email: input.email.toLowerCase(),
            passwordHash,
            role: input.role,
            permissions: ROLE_PERMISSIONS[input.role],
            isActive: true,
        });
        return this.sanitizeUser(user);
    }
    async updateUser(targetId, actorId, updates) {
        const user = await User.findById(targetId);
        if (!user) {
            throw new NotFoundError('Target user not found');
        }
        if (targetId === actorId && updates.isActive === false) {
            throw new BadRequestError('You cannot deactivate your own active session account');
        }
        if (targetId === actorId && updates.role && updates.role !== user.role) {
            throw new BadRequestError('You cannot downgrade your own role');
        }
        if (updates.name !== undefined)
            user.name = updates.name;
        if (updates.role !== undefined) {
            user.role = updates.role;
            user.permissions = ROLE_PERMISSIONS[updates.role];
        }
        if (updates.isActive !== undefined)
            user.isActive = updates.isActive;
        await user.save();
        return this.sanitizeUser(user);
    }
}
export const authService = new AuthService();
