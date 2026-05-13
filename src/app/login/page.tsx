'use client';

import { useState, useEffect, FormEvent } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Leaf, AlertCircle, Sun, Moon } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('soilo_theme');
      const t = saved === 'light' ? 'light' : 'dark';
      setTheme(t);
      document.body.classList.remove('theme-dark', 'theme-light');
      document.body.classList.add('theme-' + t);
    } catch {}
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.body.classList.remove('theme-dark', 'theme-light');
    document.body.classList.add('theme-' + next);
    try { localStorage.setItem('soilo_theme', next); } catch {}
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (err: unknown) {
      const code = (err as { code?: string }).code;
      if (code === 'auth/user-not-found' || code === 'auth/invalid-credential' || code === 'auth/invalid-email') {
        setError('No account found with these credentials. Contact your administrator.');
      } else if (code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again.');
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Try again later.');
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-0)' }}>
      <button onClick={toggleTheme} className="fixed top-4 right-4 p-2 rounded-lg hover:bg-3 text-2" style={{ border: '1px solid var(--border)' }}>
        {theme === 'dark' ? <Sun size={16} style={{ color: 'var(--text-mute)' }} /> : <Moon size={16} style={{ color: 'var(--text-mute)' }} />}
      </button>
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
               style={{ background: 'var(--green-3)' }}>
            <Leaf size={28} style={{ color: 'var(--green-1)' }} />
          </div>
          <span className="logo-word text-2xl">Soilo</span>
          <p className="text-sm mt-1" style={{ color: 'var(--text-mute)' }}>Soil Intelligence Platform</p>
        </div>

        {/* Card */}
        <div className="card-flat p-8">
          <h1 className="text-xl font-bold mb-1" style={{ color: 'var(--text-1)' }}>Sign in</h1>
          <p className="text-sm mb-6" style={{ color: 'var(--text-mute)' }}>
            Enter the credentials provided by your administrator.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-mute)' }}>
                Email
              </label>
              <input
                type="email"
                className="input w-full"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-mute)' }}>
                Password
              </label>
              <input
                type="password"
                className="input w-full"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm"
                   style={{ background: 'color-mix(in oklab, var(--danger) 12%, transparent)', color: 'var(--danger)', border: '1px solid color-mix(in oklab, var(--danger) 25%, transparent)' }}>
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full justify-center mt-1"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: 'var(--text-mute)' }}>
          Access is by invitation only.
        </p>
      </div>
    </div>
  );
}
