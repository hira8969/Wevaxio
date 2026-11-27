import React, { useEffect, useState } from 'react';
import { KeyRound, Shield, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';
import { api, getApiErrorMessage } from '@/lib/api';
import type { AdminUser, UserRole } from '@/types/cms';

export function SettingsModule() {
  const { user, hasPermission } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'editor' as UserRole,
  });

  const canManageUsers = hasPermission('users:manage');

  const loadUsers = async () => {
    if (!canManageUsers) return;
    const res = await api.get<{ data: AdminUser[] }>('/auth/users');
    setUsers(res.data.data);
  };

  useEffect(() => {
    void loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canManageUsers]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.patch('/auth/change-password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      toast.success('Password updated securely');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/users', newUser);
      setNewUser({ name: '', email: '', password: '', role: 'editor' });
      toast.success('Administrator account created');
      await loadUsers();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleUpdateUser = async (id: string, updates: { role?: UserRole; isActive?: boolean }) => {
    try {
      await api.patch(`/auth/users/${id}`, updates);
      toast.success('User permissions updated');
      await loadUsers();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 surface-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
            <Shield className="w-4 h-4" /> Active Session
          </div>
          <div>
            <div className="font-display text-xl font-semibold text-wvx-text">{user?.name}</div>
            <div className="text-sm text-wvx-secondary">{user?.email}</div>
            <div className="mt-2 inline-block rounded-md border sample-chip px-2.5 py-1 font-mono text-xs ">
              Role: {user?.role}
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-wvx-secondary/75 mb-2">Granted Permissions</div>
            <div className="flex flex-wrap gap-1.5">
              {user?.permissions.map((perm) => (
                <span
                  key={perm}
                  className="rounded bg-wvx-canvas border border-wvx-border px-2 py-0.5 font-mono text-[10px] text-wvx-secondary"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handlePasswordChange} className="lg:col-span-7 surface-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
            <KeyRound className="w-4 h-4" /> Change Password
          </div>
          <div>
            <label className="block text-xs text-wvx-secondary mb-1">Current Password</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>
          <div>
            <label className="block text-xs text-wvx-secondary mb-1">
              New Password (min 8 characters)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl wvx-btn-primary px-5 py-2.5 text-xs font-semibold "
          >
            Update Password
          </button>
        </form>
      </div>

      {canManageUsers && (
        <div className="surface-panel rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
            <UserPlus className="w-4 h-4" /> User Roles & Access Control
          </div>

          <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <input
              required
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3 py-2 text-xs text-wvx-text"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3 py-2 text-xs text-wvx-text"
            />
            <input
              required
              type="password"
              minLength={8}
              placeholder="Initial Password"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3 py-2 text-xs text-wvx-text"
            />
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3 py-2 text-xs text-wvx-text"
            >
              <option value="admin">admin</option>
              <option value="editor">editor</option>
              <option value="viewer">viewer</option>
              <option value="super_admin">super_admin</option>
            </select>
            <button
              type="submit"
              className="rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
            >
              Create Account
            </button>
          </form>

          <div className="divide-y divide-wvx-border">
            {users.map((u) => (
              <div
                key={u.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-medium text-wvx-text">{u.name}</div>
                  <div className="text-xs text-wvx-secondary">{u.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={u.role}
                    disabled={u.id === user?.id}
                    onChange={(e) =>
                      handleUpdateUser(u.id, { role: e.target.value as UserRole })
                    }
                    className="rounded-lg border border-wvx-border bg-wvx-canvas px-2.5 py-1 text-xs text-wvx-text disabled:opacity-50"
                  >
                    <option value="super_admin">super_admin</option>
                    <option value="admin">admin</option>
                    <option value="editor">editor</option>
                    <option value="viewer">viewer</option>
                  </select>
                  <button
                    type="button"
                    disabled={u.id === user?.id}
                    onClick={() => handleUpdateUser(u.id, { isActive: !u.isActive })}
                    className={`rounded-lg border px-3 py-1 text-xs disabled:opacity-40 ${
                      u.isActive
                        ? 'border-emerald-700/30 text-emerald-700'
                        : 'border-red-700/30 text-red-700'
                    }`}
                  >
                    {u.isActive ? 'Active' : 'Disabled'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

