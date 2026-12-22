import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, X } from 'lucide-react';
import { adminLogin } from '../api/adminApi';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { loginSchema, LoginFormData } from '../utils/validators';

export const AdminLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setServerError(null);
    try {
      const res = await adminLogin(data.email.trim(), data.password.trim());
      if (!res || typeof res !== 'object' || !res?.data?.token) {
        throw new Error('Backend API did not return a login token. Make sure the backend server is running and VITE_API_URL is configured.');
      }
      localStorage.setItem('adminToken', res.data.token);
      toast.success('Welcome back!');
      navigate('/admin/dashboard');
    } catch (err: any) {
      const status = err.response?.status;
      const msg =
        status === 405
          ? 'Backend API is not connected on this domain (HTTP 405). Deploy the backend server and set VITE_API_URL or route /api/* to the server.'
          : err.response?.data?.message ||
            (err.code === 'ERR_NETWORK'
              ? 'Cannot reach backend server (http://localhost:5000). Make sure server is running.'
              : err.message || 'Invalid email or password');
      setServerError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between gap-3 mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-accent)] hover:underline"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </Link>

          <Link
            to="/"
            aria-label="Close Admin Login"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 text-xs font-medium text-[var(--color-muted)] hover:border-[var(--color-accent)]/50 hover:text-[var(--color-text)] transition-colors"
          >
            <X size={14} />
            <span>Close</span>
          </Link>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold gradient-text mb-2">Admin Login</h1>
          <p className="text-sm text-[var(--color-muted)]">
            Sign in with your configured admin credentials to manage A–Z content
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-6 sm:p-8 space-y-5">
          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="sojibahmedshorif25@gmail.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter password"
              error={errors.password?.message}
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-9 text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <Button type="submit" loading={loading} icon={<Lock size={16} />} className="w-full">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
};
