import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { SeoHead } from '@/components/common/SeoHead';
import { WevaxioLogo } from '@/components/common/WevaxioLogo';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/lib/api';

export function AdminLoginPage() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!loading && user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      toast.success('Signed in to WEVAXIO CMS');
      navigate('/admin', { replace: true });
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Invalid administrator credentials');
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead title="Admin Sign In | WEVAXIO CMS" noIndex />
      <div className="min-h-screen bg-wvx-canvas text-wvx-text flex items-center justify-center p-4 hairline-grid transition-colors duration-200">
        <div className="w-full max-w-md space-y-6">
          <div className="flex items-center justify-between gap-3">
            <WevaxioLogo size="md" />
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="wvx-btn-text inline-flex items-center gap-1.5 text-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Public Site
              </Link>
            </div>
          </div>

          <div className="surface-panel rounded-2xl p-7 md:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                <ShieldCheck className="w-4 h-4" /> Protected Control Plane
              </div>
              <h1 className="font-display text-2xl font-bold text-wvx-text">
                WEVAXIO Admin Sign In
              </h1>
              <p className="text-sm text-wvx-secondary">
                Authenticate with your role-scoped administrator credentials.
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="block text-xs font-medium text-wvx-secondary mb-1.5">
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@wevaxio.com"
                  className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-secondary/75 focus:border-wvx-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-xs font-medium text-wvx-secondary mb-1.5">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-4 py-2.5 text-sm text-wvx-text placeholder:text-wvx-secondary/75 focus:border-wvx-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl wvx-btn-primary py-3 text-sm font-semibold disabled:opacity-60 transition-all"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Authenticating...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" /> Sign In to CMS
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
