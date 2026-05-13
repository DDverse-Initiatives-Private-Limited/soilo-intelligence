'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getIdToken } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/lib/auth-context';
import { Leaf, Plus, Trash2, Key, UserCheck, UserX, AlertCircle, Check, X } from 'lucide-react';

interface User {
  uid: string;
  email: string;
  displayName?: string;
  disabled: boolean;
  createdAt?: string;
  lastSignIn?: string;
}

async function apiRequest(method: string, body?: object) {
  const token = auth.currentUser ? await getIdToken(auth.currentUser) : null;
  const res = await fetch('/api/admin/users', {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json()).error || 'Request failed');
  return res.json();
}

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [createEmail, setCreateEmail] = useState('');
  const [createName, setCreateName] = useState('');
  const [createPassword, setCreatePassword] = useState('');
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const [resetUid, setResetUid] = useState('');
  const [resetPw, setResetPw] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

  const loadUsers = useCallback(async () => {
    try {
      setFetching(true);
      const data = await apiRequest('GET');
      setUsers(data.users);
    } catch (e: unknown) {
      setError((e as Error).message);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    if (!loading && !user) { router.push('/login'); return; }
    if (!loading && user) {
      if (user.email !== adminEmail) { router.push('/dashboard'); return; }
      loadUsers();
    }
  }, [user, loading, router, adminEmail, loadUsers]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreateLoading(true);
    setCreateError('');
    setCreateSuccess('');
    try {
      await apiRequest('POST', { email: createEmail, password: createPassword, displayName: createName });
      setCreateSuccess(`User ${createEmail} created successfully.`);
      setCreateEmail(''); setCreatePassword(''); setCreateName('');
      loadUsers();
    } catch (err: unknown) {
      setCreateError((err as Error).message);
    } finally {
      setCreateLoading(false);
    }
  }

  async function handleDelete(uid: string, email: string) {
    if (!confirm(`Delete user ${email}? This cannot be undone.`)) return;
    try {
      await apiRequest('DELETE', { uid });
      loadUsers();
    } catch (err: unknown) {
      alert((err as Error).message);
    }
  }

  async function handleToggle(uid: string, disabled: boolean) {
    try {
      await apiRequest('PATCH', { uid, disabled: !disabled });
      loadUsers();
    } catch (err: unknown) {
      alert((err as Error).message);
    }
  }

  async function handleResetPassword(uid: string) {
    if (!resetPw || resetPw.length < 6) { alert('Password must be at least 6 characters.'); return; }
    setResetLoading(true);
    try {
      await apiRequest('PATCH', { uid, password: resetPw });
      setResetPw(''); setResetUid('');
      alert('Password updated successfully.');
    } catch (err: unknown) {
      alert((err as Error).message);
    } finally {
      setResetLoading(false);
    }
  }

  if (loading || !user) return (
    <div className="h-screen flex items-center justify-center bg-0">
      <div className="text-mute text-sm">Loading…</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-0">
      {/* Header */}
      <header className="flex items-center px-6 h-14 border-b b-border bg-1 sticky top-0 z-10">
        <div className="flex items-center gap-2 mr-6">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--green-3)' }}>
            <Leaf size={16} style={{ color: 'var(--green-1)' }} />
          </div>
          <span className="logo-word">Soilo</span>
          <span className="text-[11px] text-mute ml-1 border b-border px-2 py-0.5 rounded-full">Admin</span>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-mute">{user.email}</span>
          <button onClick={() => router.push('/dashboard')} className="btn btn-ghost text-[12px]">← Dashboard</button>
        </div>
      </header>

      <div className="px-6 py-6 max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h1 className="text-[22px] font-bold text-1 tracking-tight">User Management</h1>
            <p className="text-[13px] text-mute mt-0.5">Create and manage platform access for your team</p>
          </div>
          <button onClick={() => setShowCreate(v => !v)} className="btn btn-primary">
            <Plus size={14} />Add User
          </button>
        </div>

        {/* Create user form */}
        {showCreate && (
          <div className="card-flat p-5 mb-5 fade-in">
            <div className="text-sm font-semibold text-1 mb-4">New User</div>
            <form onSubmit={handleCreate} className="grid grid-cols-3 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] text-mute uppercase tracking-wider">Email</label>
                <input type="email" className="input" placeholder="user@example.com" value={createEmail} onChange={e => setCreateEmail(e.target.value)} required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] text-mute uppercase tracking-wider">Display Name</label>
                <input type="text" className="input" placeholder="Full name (optional)" value={createName} onChange={e => setCreateName(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] text-mute uppercase tracking-wider">Temporary Password</label>
                <input type="password" className="input" placeholder="Min. 6 characters" value={createPassword} onChange={e => setCreatePassword(e.target.value)} required minLength={6} />
              </div>
              <div className="col-span-3 flex items-center gap-3">
                <button type="submit" disabled={createLoading} className="btn btn-primary">
                  {createLoading ? 'Creating…' : 'Create User'}
                </button>
                <button type="button" onClick={() => { setShowCreate(false); setCreateError(''); setCreateSuccess(''); }} className="btn btn-ghost">
                  Cancel
                </button>
                {createError && (
                  <div className="flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--danger)' }}>
                    <AlertCircle size={13} />{createError}
                  </div>
                )}
                {createSuccess && (
                  <div className="flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--green-1)' }}>
                    <Check size={13} />{createSuccess}
                  </div>
                )}
              </div>
            </form>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 p-4 rounded-xl mb-4 text-sm" style={{ background: 'color-mix(in oklab, var(--danger) 12%, transparent)', color: 'var(--danger)', border: '1px solid color-mix(in oklab, var(--danger) 25%, transparent)' }}>
            <AlertCircle size={15} />{error}
          </div>
        )}

        {/* Users table */}
        <div className="card-flat overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b b-border-soft bg-1">
            <div className="text-sm font-semibold text-1">
              {fetching ? 'Loading users…' : `${users.length} user${users.length !== 1 ? 's' : ''}`}
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Email</th>
                <th>Name</th>
                <th>Created</th>
                <th>Last sign-in</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.uid}>
                  <td>
                    <div className="font-medium text-1">{u.email}</div>
                    {u.email === adminEmail && <span className="pill pill-blue text-[9px]">Admin</span>}
                  </td>
                  <td className="text-mute">{u.displayName || '—'}</td>
                  <td className="text-mute text-[12px]">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                  <td className="text-mute text-[12px]">{u.lastSignIn ? new Date(u.lastSignIn).toLocaleDateString() : 'Never'}</td>
                  <td>
                    <span className={'pill ' + (u.disabled ? 'pill-red' : 'pill-green')}>
                      {u.disabled ? 'Disabled' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      {/* Reset password inline */}
                      {resetUid === u.uid ? (
                        <div className="flex items-center gap-1">
                          <input type="password" className="input text-[11px] py-1" style={{ width: 120 }} placeholder="New password" value={resetPw} onChange={e => setResetPw(e.target.value)} />
                          <button onClick={() => handleResetPassword(u.uid)} disabled={resetLoading} className="p-1.5 rounded hover:bg-3 text-green-1" title="Confirm"><Check size={13} /></button>
                          <button onClick={() => { setResetUid(''); setResetPw(''); }} className="p-1.5 rounded hover:bg-3 text-mute" title="Cancel"><X size={13} /></button>
                        </div>
                      ) : (
                        <button onClick={() => setResetUid(u.uid)} className="p-1.5 rounded hover:bg-3 text-mute" title="Reset password"><Key size={13} /></button>
                      )}
                      <button onClick={() => handleToggle(u.uid, u.disabled)} className="p-1.5 rounded hover:bg-3 text-mute" title={u.disabled ? 'Enable user' : 'Disable user'}>
                        {u.disabled ? <UserCheck size={13} /> : <UserX size={13} />}
                      </button>
                      {u.email !== adminEmail && (
                        <button onClick={() => handleDelete(u.uid, u.email)} className="p-1.5 rounded hover:bg-3" style={{ color: 'var(--danger)' }} title="Delete user">
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!fetching && users.length === 0 && (
                <tr><td colSpan={6} className="text-center text-mute py-8">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-center text-[11px] mt-6" style={{ color: 'var(--text-mute)' }}>
          Users created here can log in at <strong>soilo.in/login</strong> with their email and temporary password.
        </p>
      </div>
    </div>
  );
}
